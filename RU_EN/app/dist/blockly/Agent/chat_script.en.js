const softType = "twen"
// 禁止浏览器默认的拖放行为（拖文件到页面会自动打开）
document.addEventListener('dragover', function(e) { e.preventDefault(); });
document.addEventListener('drop', function(e) { e.preventDefault(); });

try {
    if (typeof marked !== 'undefined' && marked.parse) {
        marked.setOptions({
            breaks: true,
            gfm: true
        });
        console.log('marked.js loaded and configured successfully');
    } else {
        console.error('marked.js not loaded properly');
    }
} catch(e) {
    console.error('marked.js error:', e);
}
console.log('After marked.js - QWebChannel:', typeof QWebChannel);
var initAttempts = 0;
var maxAttempts = 10;

function initQWebChannel() {
    console.log('initQWebChannel called, attempt:', initAttempts + 1);

    if (window.chat_bridge && window.chat_bridge.task_status_changed) {
        window.chat_bridge.task_status_changed.connect(function(isRunning) {
            setButtonsRunning(isRunning);
        });
        if (window.chat_bridge.filesSelected) {
            window.chat_bridge.filesSelected.connect(onFilesSelected);
        }
        connectHistorySignals();
        initAttempts = 0;
        return true;
    }

    if (window.parent && window.parent.chat_bridge) {
        console.log('Using chat_bridge from parent window');
        window.chat_bridge = window.parent.chat_bridge;
        if (window.chat_bridge && window.chat_bridge.task_status_changed) {
            window.chat_bridge.task_status_changed.connect(function(isRunning) {
                setButtonsRunning(isRunning);
            });
        }
        if (window.chat_bridge && window.chat_bridge.filesSelected) {
            window.chat_bridge.filesSelected.connect(onFilesSelected);
        }
        connectHistorySignals();
        initAttempts = 0;
        return true;
    }

    if (typeof qt !== 'undefined' && qt.webChannelTransport) {
        console.log('Initializing QWebChannel from qt...');
        try {
            new QWebChannel(qt.webChannelTransport, function(channel) {
                window.chat_bridge = channel.objects.chatBridge;
                if (window.chat_bridge) {
                    if (window.chat_bridge.task_status_changed) {
                        window.chat_bridge.task_status_changed.connect(function(isRunning) {
                            setButtonsRunning(isRunning);
                        });
                    }
                    if (window.chat_bridge.filesSelected) {
                        window.chat_bridge.filesSelected.connect(onFilesSelected);
                    }
                    connectHistorySignals();
                }
            });
            initAttempts = 0;
            return true;
        } catch (e) {
            console.error('QWebChannel init error:', e);
        }
    }

    initAttempts++;
    if (initAttempts < maxAttempts) {
        // 主动轮询有限次：覆盖「父 window 已就绪但 chat_bridge_ready 消息丢失」的场景
        console.log('Waiting for qt.webChannelTransport or parent chat_bridge... attempt', initAttempts);
        setTimeout(initQWebChannel, 500);
    } else {
        // 主动轮询耗尽后不放弃，转为「事件驱动常驻」：
        // 后续任意一次 chat_bridge_ready 消息都会再次驱动 initQWebChannel()。
        // 这样无论 Python 端补推 chat_bridge_ready 的时机如何（甚至完全不发），
        // 只要父 window.chat_bridge 最终注册就绪并推一次消息，iframe 都能拿到桥接。
        console.warn('主动轮询耗尽，转入等待 chat_bridge_ready 事件驱动重试');
        window.__waitingBridgeReady = true;
    }
    return false;
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        initQWebChannel();
    });
} else {
    initQWebChannel();
}

// 监听父页面的窗口打开事件
window.addEventListener('message', function(event) {
    // 接收来自父页面的自定义事件消息
    if (event.data && event.data.type === 'aiAssistantModalOpened') {
        console.log('AI助手窗口已打开', event.data.timestamp);
        console.log('agent_user_info_init:', sessionStorage.agent_user_info_init);
        // 窗口重新打开：恢复接收后端消息（结束会话时丢弃的残留输出不再补进来）
        window.__aiSessionEnded = false;
        // 对话框已准备好，加载模型列表
        setTimeout(function() {
            loadModelsList().catch(function(err) {
                console.error('loadModelsList error:', err);
            });
            // 加载主板描述
            if (window.chat_bridge && window.chat_bridge.getBoardDescription) {
                window.chat_bridge.getBoardDescription();
            }
        }, 200);
    }
    else if (event.data && event.data.type === 'aiAssistantModalClosed') {
        console.log('AI助手窗口已关闭', event.data.timestamp);
    }
    else if (event.data && event.data.type === 'aiAssistantSessionEnd') {
        // 父页面「×」= 结束本次会话：中止任务并清空对话，保证下次打开是全新对话
        console.log('收到结束会话请求');
        endAiAssistantSession();
    }
});

window.addEventListener('message', function(event) {
    // 会话已结束（父页面「×」关闭并已清空对话）：丢弃上一轮任务的残留输出
    // （停止/完成统计、工具结果、token 用量等），避免它们重新污染刚清空的对话。
    // 主板描述、提示词等非对话内容照常处理；重开窗口或发起新任务时恢复接收。
    if (window.__aiSessionEnded) {
        var _t = event.data && event.data.type;
        if (_t === 'add_message' || _t === 'endStreaming'
            || _t === 'token_usage' || _t === 'ask_user') {
            return;
        }
    }
    if (event.data && event.data.type === 'chat_bridge_ready') {
        console.log('Received chat_bridge_ready from parent');
        // 无论当前处于「主动轮询中」「已转入事件等待」还是「首次加载」，
        // 收到就绪通知都重置计数并立即重试验图拿到 bridge。
        // 若此时 bridge 仍未就绪（消息过早），initQWebChannel 会再次进入
        // 轮询/等待，不报错放弃。
        window.__waitingBridgeReady = false;
        initAttempts = 0;
        initQWebChannel();
    }
    if (event.data && event.data.type === 'focus_input') {
        console.log('Received focus_input request');
        var inputArea = document.getElementById('inputArea');
        if (inputArea) {
            setTimeout(function() {
                inputArea.focus();
            }, 100);
        }
    }
    if (event.data && event.data.type === 'add_message') {
        addMessage(event.data.messageType, event.data.content);
    }
    if (event.data && event.data.type === 'update_editor_code') {
        console.log('Received update_editor_code request');
        if (window.parent.EDITOR && window.parent.EDITOR.setCode) {
            window.parent.EDITOR.setCode(event.data.code);
        }
    }
    if (event.data && event.data.type === 'endStreaming') {
        console.log('Received endStreaming request');
        endStreaming();
    }
    if (event.data && event.data.type === 'ask_user') {
        console.log('Received ask_user request');
        showAskUserUI(event.data.questions);
    }
    if (event.data && event.data.type === 'load_prompts') {
        console.log('Received load_prompts from backend');
        PROMPT_TEMPLATES = event.data.prompts || [];
        initPromptPanel();
    }
    if (event.data && event.data.type === 'token_usage') {
        console.log('Received token_usage from backend');
        try {
            var data = typeof event.data.data === 'string' ? JSON.parse(event.data.data) : event.data.data;
            updateContextUsage(data);
        } catch(e) {
            console.log('token_usage parse error:', e);
        }
    }
    if (event.data && event.data.type === 'update_board_description') {
        console.log('Received update_board_description from backend');
        try {
            var description = event.data.description;
            var welcomeTextEl = document.getElementById('welcomeText');
            if (welcomeTextEl) {
                // 如果有描述则显示描述，否则显示默认文本
                if (description) {
                    welcomeTextEl.innerHTML = description;
                } else {
                    welcomeTextEl.innerHTML = '开始对话吧！输入您的指令，AI 将为您提供帮助。';
                }
            }
        } catch(e) {
            console.log('update_board_description error:', e);
        }
    }
});

var AVATARS = {
    user: '👤', assistant: '🤖', system: '⚙️',
    thinking: '💭', tool: '⚡', tool_calling: '⏳',
    error: '❌', success: '✨', info: 'ℹ️'
};
var ROLE_NAMES = {
    user: '用户', assistant: '助手', system: '系统',
    thinking: '思考', tool: '工具调用', tool_calling: '工具调用中',
    error: '错误', success: '成功', info: '提示'
};

var TOOL_ICONS = {
    read_file: '📖', write_file: '✏️', edit_file: '📝', append_file: '📋',
    list_dir: '📁', exec: '⌨️', web_search: '🔍', web_fetch: '🌐',
    cron: '⏰', find_skills: '🔎', install_skill: '📦', spawn: '🚀',
    ask_user: '❓',
    read_code: '📖', write_code: '✏️', edit_code: '📝',
    search_file: '🔍', search_code: '🔍',
    read_pdf: '📄', get_library_files: '📦', load_extension_lib: '📦'
};

function getToolIcon(name) { return TOOL_ICONS[name] || '⚡'; }

// 取路径最后一段作为显示用文件名（兼容 \ 和 /）
function _baseName(p) {
    if (!p) return '';
    var seg = String(p).split(/[\\/]/);
    return seg[seg.length - 1] || p;
}

// 读取范围标签 "L起点-终点"；未知终点（未指定 limit 或从某行读到结尾）用 end
function _readRangeLabel(args) {
    var start = parseInt(args.offset, 10);
    if (!start || start < 1) start = 1;
    var end = 'end';
    var limit = parseInt(args.limit, 10);
    if (limit > 0) end = start + limit - 1;
    return 'L' + start + '-' + end;
}

function getToolArgsSummary(name, args) {
    if (name === 'exec') return args.command || '';
    if (name === 'read_file') return _baseName(args.path) + ' ' + _readRangeLabel(args);
    if (name === 'read_code') return _readRangeLabel(args);
    if (name === 'write_file' || name === 'write_code') return args.path || '';
    if (name === 'edit_file' || name === 'edit_code') {
        var t = (args.old_text || '').replace(/\s+/g, ' ').trim();
        return (args.path || '') + (t ? ' ← ' + (t.length > 60 ? t.substring(0, 60) + '...' : t) : '');
    }
    if (name === 'append_file') return args.path || '';
    if (name === 'search_file') return _baseName(args.path) + ' : ' + (args.query || '');
    if (name === 'search_code') return (args.query || '');
    if (name === 'list_dir') return args.path || '';
    if (name === 'web_search') return args.query || '';
    if (name === 'web_fetch') return args.url || '';
    if (name === 'cron') return args.message || args.action || '';
    if (name === 'find_skills') return args.query || '';
    if (name === 'install_skill') return args.slug || '';
    if (name === 'spawn') return args.label || args.task || '';
    if (name === 'ask_user') return '向用户提问';
    var safe = {};
    for (var k in args) {
        if (!Object.prototype.hasOwnProperty.call(args, k)) continue;
        var v = args[k];
        if ((k === 'content' || k === 'code' || k === 'old_text' || k === 'new_text' || k === 'old_string' || k === 'new_string') && typeof v === 'string') {
            var oneLine = v.replace(/\s+/g, ' ').trim();
            safe[k] = oneLine.length > 100 ? oneLine.substring(0, 100) + '...' : oneLine;
            continue;
        }
        safe[k] = v;
    }
    return truncateStr(JSON.stringify(safe), 200);
}

function truncateStr(s, max) {
    if (!s) return '';
    return s.length > max ? s.substring(0, max) + '...' : s;
}

function escapeHtml(s) {
    if (!s) return '';
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

var isRunning = false;
var isStopped = false;
var streamingMessageEl = null;
var streamingType = null;
var roundContainer = null;
var pendingToolCallingEls = [];
var pendingToolCallingTimes = [];
var pendingToolResult = null;
var TOOL_CALLING_MIN_DISPLAY = 600;

function formatTime() {
    var d = new Date();
    var h = d.getHours().toString().padStart(2, '0');
    var m = d.getMinutes().toString().padStart(2, '0');
    return h + ':' + m;
}

function renderMarkdown(text) {
    if (!text) return '';
    try {
        return marked.parse(text);
    } catch (e) {
        return text;
    }
}

function startRound() {
    if (roundContainer) return;
    hideTyping();
    var container = document.getElementById('chatMessages');
    var welcome = container.querySelector('.welcome');
    if (welcome) welcome.remove();

    roundContainer = document.createElement('div');
    roundContainer.className = 'round';
    roundContainer.innerHTML =
        '<div class="round-header">' +
            '<div class="avatar">' + AVATARS.assistant + '</div>' +
            '<span class="message-role">' + ROLE_NAMES.assistant + '</span>' +
            '<span class="message-time">' + formatTime() + '</span>' +
        '</div>' +
        '<div class="round-content"></div>';
    container.appendChild(roundContainer);
    scrollToBottom();
}

function endRound() {
    roundContainer = null;
}

function cancelRound() {
    if (roundContainer) {
        roundContainer.remove();
        roundContainer = null;
    }
    endStreaming();
}

function createMessageElement(type, content, timestamp) {
    var div = document.createElement('div');
    div.className = 'message ' + type;

    if (type === 'tool') {
        try {
            var data = JSON.parse(content);
            var toolName = data.name || 'unknown';
            var toolArgs = data.args || {};
            var toolResult = data.result || '';
            var icon = getToolIcon(toolName);
            var summary = escapeHtml(getToolArgsSummary(toolName, toolArgs));
            var detail = escapeHtml(toolResult);
            div.innerHTML =
                '<div class="message-content">' +
                    '<div class="tool-row">' +
                        '<span class="tool-icon">' + icon + '</span>' +
                        '<span class="tool-name">' + toolName + '</span>' +
                        '<span class="tool-args">' + summary + '</span>' +
                        '<span class="tool-expand" onclick="toggleToolDetail(this)">展开结果</span>' +
                    '</div>' +
                    '<div class="tool-detail"><pre>' + detail + '</pre></div>' +
                '</div>';
        } catch (e) {
            var avatar = AVATARS[type] || AVATARS.info;
            var roleName = ROLE_NAMES[type] || type;
            div.innerHTML =
                '<div class="avatar">' + avatar + '</div>' +
                '<div class="message-content">' +
                    '<div class="message-header">' +
                        '<span class="message-role">' + roleName + '</span>' +
                        '<span class="message-time">' + timestamp + '</span>' +
                    '</div>' +
                    '<div class="message-body">' + renderMarkdown(content) + '</div>' +
                '</div>';
        }
        return div;
    }

    if (type === 'thinking') {
        div.innerHTML =
            '<div class="avatar">' + AVATARS.thinking + '</div>' +
            '<div class="message-content">' +
                '<span class="thinking-toggle" onclick="toggleThinking(this)">显示思考过程</span>' +
                '<div class="thinking-content collapsed">' + renderMarkdown(content) + '</div>' +
            '</div>';
        return div;
    }

    var avatar = AVATARS[type] || AVATARS.info;
    var roleName = ROLE_NAMES[type] || type;

    div.innerHTML =
        '<div class="avatar">' + avatar + '</div>' +
        '<div class="message-content">' +
            '<div class="message-header">' +
                '<span class="message-role">' + roleName + '</span>' +
                '<span class="message-time">' + timestamp + '</span>' +
            '</div>' +
            '<div class="message-body">' + renderMarkdown(content) + '</div>' +
        '</div>';

    return div;
}

// 修改文本节点值而非重建节点：textContent 赋值会触发 DOMNodeInserted，导致滚动容器跳到底部
function setTextNoInsert(el, text) {
    if (el.firstChild && el.firstChild.nodeType === 3) {
        el.firstChild.nodeValue = text;
    } else {
        el.textContent = text;
    }
}

function toggleToolDetail(el) {
    var msg = el.closest('.message.tool');
    if (msg) {
        msg.classList.toggle('expanded');
        setTextNoInsert(el, msg.classList.contains('expanded') ? '收起结果' : '展开结果');
    }
}

function addMessage(type, content) {
    if (type === 'streaming' && isStopped) {
        console.log('Task stopped, ignoring streaming message');
        return;
    }
    
    if (type === 'streaming') {
        try {
            var jsonData = JSON.parse(content);
            if (jsonData.type === 'thinking') {
                updateThinking(jsonData.content);
                return;
            } else if (jsonData.type === 'assistant') {
                updateStreamingContent(jsonData.content);
                return;
            } else if (jsonData.type === 'queued') {
                showQueued(jsonData.content, jsonData.remaining);
                return;
            } else if (jsonData.type === 'retry_notice') {
                showRetryNotice(jsonData.content);
                return;
            } else if (jsonData.type === 'error') {
                // 上游错误帧（如模型不支持关闭思考、读取超时等）：
                // 清除排队/重试中间态后展示错误气泡，并结束本次流式渲染
                var errText = jsonData.content || '模型响应异常，请稍后重试';
                if (typeof jsonData.code !== 'undefined' && jsonData.code !== null) {
                    errText += '（错误码: ' + jsonData.code + '）';
                }
                showErrorNotice(errText);
                _historyRecord('error', errText);
                return;
            } else if (jsonData.type === 'tool') {
                updateToolCall(JSON.stringify(jsonData.content));
                return;
            } else {
                // 未知流式类型（如 chunk 数据块）：不渲染消息气泡，仅提示，避免逐条渲染卡顿
                console.warn('未知流式消息类型:', jsonData.type);
                setStatus("Data processing…");
                return;
            }
        } catch (e) {
            console.log('Not valid JSON, falling back to old format');
        }
    }

    if (type === 'error') {
        showErrorNotice(content);
        return;
    }

    if (type === 'tool_calling') {
        try {
            var data = JSON.parse(content);
            var toolName = data.name || 'unknown';
            var toolArgs = data.args || {};
            var isStreaming = data.streaming === true;
            var icon = getToolIcon(toolName);
            var summary = escapeHtml(getToolArgsSummary(toolName, toolArgs));
            var summaryRaw = getToolArgsSummary(toolName, toolArgs);
            if (summary && pendingToolCallingEls.length > 0) {
                var lastEl = pendingToolCallingEls[pendingToolCallingEls.length - 1];
                var nameEl = lastEl.querySelector('.tool-name');
                if (nameEl && nameEl.textContent === toolName) {
                    var argsEl = lastEl.querySelector('.tool-args');
                    if (argsEl) {
                        argsEl.textContent = summaryRaw;
                    }
                    scrollToBottom();
                    return;
                }
            }

            startRound();
            var roundContent = roundContainer.querySelector('.round-content');
            if (streamingMessageEl) {
                if (streamingType === 'thinking') {
                    finalizeThinkingMessage();
                } else if (streamingType === 'assistant') {
                    streamingMessageEl.classList.remove('streaming');
                    var body = streamingMessageEl.querySelector('.message-body');
                    if (!body || !body.textContent.trim()) {
                        streamingMessageEl.remove();
                    }
                }
                streamingMessageEl = null;
                streamingType = null;
            }

            var div = document.createElement('div');
            div.className = 'message tool_calling';
            div.innerHTML =
                '<div class="message-content">' +
                    '<div class="tool-row">' +
                        '<span class="tool-icon">' + icon + '</span>' +
                        '<span class="tool-name">' + toolName + '</span>' +
                        '<span class="tool-args">' + summary + '</span>' +
                        '<span class="tool-calling-status">' +
                            '<span class="tool-calling-spinner"></span>' +
                        '</span>' +
                    '</div>' +
                '</div>';
            roundContent.appendChild(div);
            scrollToBottom();
            pendingToolCallingEls.push(div);
            pendingToolCallingTimes.push(Date.now());
            pendingToolResult = null;
        } catch (e) {
            console.log('tool_calling parse error:', e);
        }
        return;
    }

    if (type === 'tool_executing') {
        try {
            var data = JSON.parse(content);
            var toolName = data.name || 'unknown';
            var toolArgs = data.args || {};
            var icon = getToolIcon(toolName);
            var summaryRaw = getToolArgsSummary(toolName, toolArgs);

            var el = null;
            var elIndex = -1;
            for (var i = 0; i < pendingToolCallingEls.length; i++) {
                var nameEl = pendingToolCallingEls[i].querySelector('.tool-name');
                if (nameEl && nameEl.textContent === toolName) {
                    el = pendingToolCallingEls[i];
                    elIndex = i;
                    break;
                }
            }

            if (el) {
                var statusEl = el.querySelector('.tool-calling-status');
                var argsEl = el.querySelector('.tool-args');
                if (statusEl) {
                    statusEl.innerHTML = '<span class="tool-calling-spinner"></span>';
                }
                if (argsEl) {
                    argsEl.textContent = summaryRaw;
                }
                scrollToBottom();
                pendingToolCallingTimes[elIndex] = Date.now();
            }
        } catch (e) {
            console.log('tool_executing parse error:', e);
        }
        return;
    }

    if (type === 'tool') {
        try {
            var data = JSON.parse(content);
            var toolName = data.name || 'unknown';
            var toolArgs = data.args || {};
            var toolResult = data.result || '';
            var icon = getToolIcon(toolName);
            var summary = escapeHtml(getToolArgsSummary(toolName, toolArgs));
            var detail = escapeHtml(toolResult);

            var el = null;
            var elIndex = -1;
            for (var i = 0; i < pendingToolCallingEls.length; i++) {
                var nameEl = pendingToolCallingEls[i].querySelector('.tool-name');
                if (nameEl && nameEl.textContent === toolName) {
                    el = pendingToolCallingEls[i];
                    elIndex = i;
                    break;
                }
            }

            if (el) {
                var createTime = pendingToolCallingTimes[elIndex] || 0;
                var elapsed = Date.now() - createTime;
                pendingToolCallingEls.splice(elIndex, 1);
                pendingToolCallingTimes.splice(elIndex, 1);

                if (elapsed < TOOL_CALLING_MIN_DISPLAY) {
                    var savedEl = el;
                    var remaining = TOOL_CALLING_MIN_DISPLAY - elapsed;
                    setTimeout(function() {
                        _replaceToolCallingWithResult({ icon: icon, toolName: toolName, summary: summary, detail: detail, el: savedEl });
                    }, remaining);
                } else {
                    _replaceToolCallingWithResult({ icon: icon, toolName: toolName, summary: summary, detail: detail, el: el });
                }
            } else {
                var container = document.getElementById('chatMessages');
                var welcome = container.querySelector('.welcome');
                if (welcome) welcome.remove();
                var timestamp = formatTime();
                var messageEl = createMessageElement(type, content, timestamp);
                startRound();
                var roundContent = roundContainer.querySelector('.round-content');
                if (streamingMessageEl && streamingMessageEl.parentNode === roundContent) {
                    if (streamingType === 'thinking') {
                        finalizeThinkingMessage();
                    }
                    streamingMessageEl = null;
                    streamingType = null;
                }
                roundContent.appendChild(messageEl);
                scrollToBottom();
            }
        } catch (e) {
            console.log('tool message parse error:', e);
        }
        return;
    }

    if (type === 'finished' && (content.includes('Token统计') || content.includes('消耗'))) {
        showCompletion('finished', content);
        endStreaming();
        return;
    }

    if (type === 'stopped' && (content.includes('Token统计') || content.includes('消耗'))) {
        showCompletion('stopped', content);
        endStreaming();
        return;
    }

    // 上下文压缩通知：info 消息携带 context_compression JSON
    if (type === 'info') {
        try {
            var compData = JSON.parse(content);
            if (compData && compData.type === 'context_compression') {
                addContextCompressionMessage(compData);
                return;
            }
        } catch (e) {
            // 非 JSON 的普通 info 消息走默认流程
        }
    }

    var container = document.getElementById('chatMessages');
    var welcome = container.querySelector('.welcome');
    if (welcome) welcome.remove();

    var timestamp = formatTime();
    var messageEl = createMessageElement(type, content, timestamp);

    if (streamingMessageEl && streamingMessageEl.parentNode === container) {
        if (streamingType === 'thinking') {
            finalizeThinkingMessage();
        }
        streamingMessageEl = null;
        streamingType = null;
    }
    container.appendChild(messageEl);
    scrollToBottom();

    if (window.parent !== window) {
        try {
            window.parent.postMessage({
                type: 'ai_message',
                messageType: type,
                content: content
            }, '*');
        } catch(e) {
            console.log('postMessage error:', e);
        }
    }

    return messageEl;
}

function updateLastMessage(type, content) {
    var container = document.getElementById('chatMessages');
    var lastMessage = container.querySelector('.message:last-child');
    if (lastMessage) {
        var messageBody = lastMessage.querySelector('.message-body');
        if (messageBody) {
            messageBody.innerHTML = renderMarkdown(content);
            scrollToBottom();
        }
    } else {
        addMessage(type, content);
    }
}

function showTyping() {
    var container = document.getElementById('chatMessages');
    var existing = container.querySelector('.typing');
    if (existing) return;

    var div = document.createElement('div');
    div.className = 'message assistant typing';
    div.innerHTML =
        '<div class="avatar">' + AVATARS.assistant + '</div>' +
        '<div class="message-content">' +
            '<div class="message-header">' +
                '<span class="message-role">' + ROLE_NAMES.assistant + '</span>' +
            '</div>' +
            '<div class="message-body">' +
                '<div class="typing-indicator">' +
                    '<span></span><span></span><span></span>' +
                '</div>' +
            '</div>' +
        '</div>';
    container.appendChild(div);
    scrollToBottom();
}

function hideTyping() {
    var container = document.getElementById('chatMessages');
    var typing = container.querySelector('.typing');
    if (typing) typing.remove();
}

function formatTokenCount(tokens) {
    if (tokens >= 1_000_000) return (tokens / 1_000_000).toFixed(1) + 'M';
    if (tokens >= 1000) return (tokens / 1000).toFixed(1) + 'K';
    return tokens.toString();
}

function updateContextUsage(data) {
    var promptTokens = data.prompt_tokens || 0;
    var contextWindow = data.context_window || 1_048_576;
    var percentage = data.percentage || 0;

    var fillEl = document.getElementById('contextUsageFill');
    var textEl = document.getElementById('contextUsageText');
    var percentEl = document.getElementById('contextUsagePercent');

    if (fillEl) {
        var width = Math.min(percentage, 100);
        fillEl.style.width = width + '%';
        fillEl.classList.remove('warning', 'danger');
        if (percentage > 80) {
            fillEl.classList.add('danger');
        } else if (percentage > 50) {
            fillEl.classList.add('warning');
        }
    }
    if (textEl) {
        textEl.textContent = formatTokenCount(promptTokens) + ' / ' + formatTokenCount(contextWindow);
    }
    if (percentEl) {
        percentEl.textContent = percentage + '%';
    }
}

function resetContextUsage() {
    var fillEl = document.getElementById('contextUsageFill');
    var textEl = document.getElementById('contextUsageText');
    var percentEl = document.getElementById('contextUsagePercent');
    if (fillEl) {
        fillEl.style.width = '0%';
        fillEl.classList.remove('warning', 'danger');
    }
    if (textEl) textEl.textContent = '0 / 1M';
    if (percentEl) percentEl.textContent = '0%';
}

function clearChat() {
    var container = document.getElementById('chatMessages');
    // 清空并重建欢迎区域，使用默认文本（主板描述会在 newChat 后由后端推送）
    container.innerHTML = '' +
        '<div class="welcome">' +
            '<div class="welcome-icon"><img src="../static/img/aiEditor.png"><h1>天问 AI Agent</h1></div>' +
            '<p id="welcomeText">开始对话吧！输入您的指令，AI 将为您提供帮助。</p>' +
        '</div>';
    endStreaming();
    roundContainer = null;
    pendingToolCallingEls = [];
    pendingToolCallingTimes = [];
    pendingToolResult = null;
    resetContextUsage();
}

// ============================
// 上下文压缩消息显示
// ============================

function formatTokenCountShort(tokens) {
    if (tokens >= 1_048_576) return (tokens / 1_048_576).toFixed(1) + 'M';
    if (tokens >= 1024) return Math.round(tokens / 1024) + 'K';
    return String(tokens);
}

var _compressionMessageEl = null;

function addContextCompressionMessage(data) {
    var container = document.getElementById('chatMessages');
    var welcome = container.querySelector('.welcome');
    if (welcome) welcome.remove();

    var status = data.status;
    var icon = '🔄';
    var text = '';
    if (status === 'start') {
        icon = '🔄';
        text = '正在压缩上下文…';
    } else if (status === 'done') {
        icon = '✅';
        text = '上下文压缩完成';
    } else if (status === 'failed') {
        icon = '⚠️';
        text = '上下文压缩未生效';
    } else if (status === 'error') {
        icon = '❌';
        text = '上下文压缩出错';
    } else {
        return; // 未知状态不显示
    }

    // done/failed/error 时替换原 start 消息，不新增
    if (status !== 'start' && _compressionMessageEl && _compressionMessageEl.parentNode) {
        var avatarEl = _compressionMessageEl.querySelector('.avatar');
        var bodyEl = _compressionMessageEl.querySelector('.message-body');
        var timeEl = _compressionMessageEl.querySelector('.message-time');
        if (avatarEl) avatarEl.textContent = icon;
        if (bodyEl) bodyEl.textContent = text;
        if (timeEl) timeEl.textContent = formatTime();
        scrollToBottom();
        _compressionMessageEl = null;
        return;
    }

    // start 时：先结束当前流式消息（但不结束 round），确保压缩消息出现在正确位置
    if (status === 'start') {
        if (streamingMessageEl) {
            if (streamingType === 'thinking') {
                finalizeThinkingMessage();
            } else if (streamingType === 'assistant') {
                streamingMessageEl.classList.remove('streaming');
                var header = streamingMessageEl.querySelector('.message-header');
                if (header) {
                    header.style.display = 'flex';
                    header.querySelector('.message-time').textContent = formatTime();
                }
            }
            streamingMessageEl = null;
            streamingType = null;
        }
        // 注意：不调用 endRound()，压缩后的继续回复应属于同一个 round
    }

    // start 或无原消息时新建
    var div = document.createElement('div');
    div.className = 'message context-compression';
    div.innerHTML =
        '<div class="avatar">' + icon + '</div>' +
        '<div class="message-content">' +
            '<div class="message-header">' +
                '<span class="message-role">上下文压缩</span>' +
                '<span class="message-time">' + formatTime() + '</span>' +
            '</div>' +
            '<div class="message-body">' + escapeHtml(text) + '</div>' +
        '</div>';

    // 插入到当前 round 内部（round-content），使压缩消息出现在同一轮的正确位置
    // 若无 round 则直接 append 到 chatMessages
    var inserted = false;
    if (roundContainer) {
        var roundContent = roundContainer.querySelector('.round-content');
        if (roundContent) {
            roundContent.appendChild(div);
            inserted = true;
        }
    }
    if (!inserted) {
        container.appendChild(div);
    }
    scrollToBottom();

    if (status === 'start') {
        _compressionMessageEl = div;
    }
}

function endStreaming() {
    hideQueued();
    if (streamingMessageEl) {
        if (streamingType === 'thinking') {
            finalizeThinkingMessage();
        } else if (streamingType === 'assistant') {
            streamingMessageEl.classList.remove('streaming');
            var body = streamingMessageEl.querySelector('.message-body');
            if (body && body.textContent.trim() === '') {
                streamingMessageEl.remove();
            } else {
                var header = streamingMessageEl.querySelector('.message-header');
                if (header) {
                    header.style.display = 'flex';
                    header.querySelector('.message-time').textContent = formatTime();
                }
            }
        }
    }
    streamingMessageEl = null;
    streamingType = null;
    pendingToolCallingEls = [];
    pendingToolCallingTimes = [];
    pendingToolResult = null;
}

var queuedMessageEl = null;
var queuedCountdownTimer = null;

// 显示/更新“排队中”提示气泡。多条心跳仅更新文案，不重建 DOM。
function showQueued(text, remaining) {
    var container = document.getElementById('chatMessages');
    if (!container) return;

    if (!queuedMessageEl) {
        var welcome = container.querySelector('.welcome');
        if (welcome) welcome.remove();

        queuedMessageEl = document.createElement('div');
        queuedMessageEl.className = 'message system queued';
        queuedMessageEl.innerHTML =
            '<div class="message-content">' +
                '<div class="queued-indicator"><span class="queued-dot"></span></div>' +
                '<div class="queued-body">' +
                    '<div class="queued-title">AI 正在排队等待</div>' +
                    '<div class="queued-text"></div>' +
                '</div>' +
            '</div>';
        container.appendChild(queuedMessageEl);
    }

    // 标题直接使用心跳返回的信息，不添加任何内容（心跳原文已含剩余秒数等信息）
    var titleEl = queuedMessageEl.querySelector('.queued-title');
    if (titleEl) {
        titleEl.textContent = text || 'AI 正在处理';
    }

    // 文本行不显示（仅保留标题一行）
    var textEl = queuedMessageEl.querySelector('.queued-text');
    if (textEl) {
        clearInterval(queuedCountdownTimer);
        queuedCountdownTimer = null;
        textEl.style.display = 'none';
    }

    // 排队心跳：根据提示的剩余秒数每秒倒计时刷新（只更新标题中的秒数数字，不添加内容）
    if (remaining != null && !isNaN(remaining)) {
        var baseText = text || '';
        var curRemaining = parseInt(remaining, 10);
        clearInterval(queuedCountdownTimer);
        queuedCountdownTimer = setInterval(function () {
            curRemaining -= 1;
            if (curRemaining <= 0) {
                clearInterval(queuedCountdownTimer);
                queuedCountdownTimer = null;
                return;
            }
            if (titleEl && baseText) {
                // 替换心跳文本中的"N 秒"数字（如"排队等待中，剩余 35 秒..."）
                titleEl.textContent = baseText.replace(/(\d+)\s*秒/, curRemaining + ' 秒');
            }
        }, 1000);
    }

    // 直接滚动到容器底部，避免排队心跳跳动、气泡后方内容被遮挡
    scrollToBottom();
}

// 移除排队气泡（正式流式回复开始或结束时调用）
function hideQueued() {
    clearInterval(queuedCountdownTimer);
    queuedCountdownTimer = null;
    if (queuedMessageEl && queuedMessageEl.parentNode) {
        queuedMessageEl.parentNode.removeChild(queuedMessageEl);
    }
    queuedMessageEl = null;
}

// ===== 自动重试提示气泡 =====
var retryNoticeEl = null;

// 显示/更新“自动重试”提示气泡（复用排队气泡样式）
function showRetryNotice(text) {
    var container = document.getElementById('chatMessages');
    if (!container) return;

    if (!retryNoticeEl) {
        var welcome = container.querySelector('.welcome');
        if (welcome) welcome.remove();

        retryNoticeEl = document.createElement('div');
        retryNoticeEl.className = 'message system queued';
        retryNoticeEl.innerHTML =
            '<div class="message-content">' +
                '<div class="queued-indicator"><span class="queued-dot"></span></div>' +
                '<div class="queued-body">' +
                    '<div class="queued-title">正在自动重试</div>' +
                    '<div class="queued-text"></div>' +
                '</div>' +
            '</div>';
        container.appendChild(retryNoticeEl);
    }

    var textEl = retryNoticeEl.querySelector('.queued-text');
    if (textEl) {
        textEl.textContent = text || '模型响应超时，正在自动重试…';
    }
    // 滚动到容器底部，避免视口停留在气泡处、遮挡下方消息
    scrollToBottom();
}

// 移除自动重试气泡（正式回复内容到达时调用）
function hideRetryNotice() {
    if (retryNoticeEl && retryNoticeEl.parentNode) {
        retryNoticeEl.parentNode.removeChild(retryNoticeEl);
    }
    retryNoticeEl = null;
}

// ===== 错误提示气泡 =====
var errorNoticeEl = null;

// 显示错误提示（如模型响应超时、上游错误帧），保留到下一次会话开始
function showErrorNotice(text) {
    var container = document.getElementById('chatMessages');
    if (!container) return;

    // 错误出现后，排队/重试等中间态提示已无意义，先移除避免与错误气泡并存
    hideQueued();
    hideRetryNotice();

    if (!errorNoticeEl) {
        var welcome = container.querySelector('.welcome');
        if (welcome) welcome.remove();

        errorNoticeEl = document.createElement('div');
        errorNoticeEl.className = 'message system queued';
        errorNoticeEl.innerHTML =
            '<div class="message-content">' +
                '<div class="queued-indicator"><span class="queued-dot"></span></div>' +
                '<div class="queued-body">' +
                    '<div class="queued-title">⚠️ 出错了</div>' +
                    '<div class="queued-text"></div>' +
                '</div>' +
            '</div>';
        container.appendChild(errorNoticeEl);
    }

    var textEl = errorNoticeEl.querySelector('.queued-text');
    if (textEl) {
        textEl.textContent = text || '模型响应异常，请稍后重试';
    }
    // 滚动到容器底部，避免视口停留在气泡处、遮挡下方消息
    scrollToBottom();
}

function _replaceToolCallingWithResult(result) {
    var el = result.el;
    if (!el || !el.parentNode) return;
    el.className = 'message tool';
    el.innerHTML =
        '<div class="message-content">' +
            '<div class="tool-row">' +
                '<span class="tool-icon">' + result.icon + '</span>' +
                '<span class="tool-name">' + result.toolName + '</span>' +
                '<span class="tool-args">' + result.summary + '</span>' +
                '<span class="tool-expand" onclick="toggleToolDetail(this)">展开结果</span>' +
            '</div>' +
            '<div class="tool-detail"><pre>' + result.detail + '</pre></div>' +
        '</div>';
    scrollToBottom();
}

function finalizeThinkingMessage() {
    if (!streamingMessageEl || streamingType !== 'thinking') return;
    if (streamingMessageEl.querySelector('.thinking-toggle')) return;
    // 先强制渲染缓冲区中尚未刷新的思考内容（节流定时器可能还没触发），
    // 否则包裹折叠结构时只能捕获到上次节流渲染的部分内容
    renderStreamingMessage();
    var messageBody = streamingMessageEl.querySelector('.message-body');
    if (messageBody) {
        var content = messageBody.innerHTML;
        // 思考过程中以展开的 message-body 实时显示（流式阶段可见），
        // 显示完成后收起气泡，避免占用过多空间，点击可再次展开
        messageBody.innerHTML =
            '<div class="thinking-toggle" onclick="toggleThinking(this)">💭 思考过程 (点击展开)</div>' +
            '<div class="thinking-content collapsed">' + content + '</div>';
    }
}

function startStreamingMessage(type) {
    hideQueued();
    if (streamingMessageEl) {
        if (streamingType === 'thinking' && type !== 'thinking') {
            finalizeThinkingMessage();
        }
        if (streamingType === type) return;
    }

    hideTyping();
    var container = document.getElementById('chatMessages');
    var welcome = container.querySelector('.welcome');
    if (welcome) welcome.remove();

    streamingType = type;
    streamingMessageEl = document.createElement('div');
    streamingMessageEl.className = 'message ' + type;

    if (type === 'thinking') {
        startRound();
        streamingMessageEl.innerHTML =
            '<div class="message-content">' +
                '<div class="message-header" style="display:none;">' +
                    '<span class="message-role">' + ROLE_NAMES.thinking + '</span>' +
                    '<span class="message-time">' + formatTime() + '</span>' +
                '</div>' +
                '<div class="message-body"></div>' +
            '</div>';
    } else if (type === 'assistant') {
        startRound();
        streamingMessageEl.innerHTML =
            '<div class="message-content">' +
                '<div class="message-header" style="display:none;">' +
                    '<span class="message-role">' + ROLE_NAMES.assistant + '</span>' +
                    '<span class="message-time">' + formatTime() + '</span>' +
                '</div>' +
                '<div class="message-body"></div>' +
                '<div class="completion-section" style="display:none;"></div>' +
            '</div>';
    } else if (type === 'tool') {
        startRound();
        streamingMessageEl.innerHTML =
            '<div class="message-content">' +
                '<div class="tool-row"></div>' +
                '<div class="tool-detail"><pre></pre></div>' +
            '</div>';
    }

    if (roundContainer && (type === 'thinking' || type === 'assistant')) {
        var roundContent = roundContainer.querySelector('.round-content');
        roundContent.appendChild(streamingMessageEl);
    } else {
        container.appendChild(streamingMessageEl);
    }
    scrollToBottom();
}

// 统一滚动到底部：直接赋值 scrollTop，避免 smooth 动画在流式高频调用下被打断、永远滚不到底
function scrollToBottom() {
    var container = document.getElementById('chatMessages');
    if (container) {
        container.scrollTop = container.scrollHeight;
    }
}

function toggleThinking(el) {
    var content = el.nextElementSibling;
    if (content.classList.contains('collapsed')) {
        content.classList.remove('collapsed');
        setTextNoInsert(el, '💭 思考过程 (点击收起)');
    } else {
        content.classList.add('collapsed');
        setTextNoInsert(el, '💭 思考过程 (点击展开)');
    }
}

// 流式渲染节流定时器：chunk 高频到达时合并渲染，避免每块全量重渲染卡顿
var _streamRenderTimer = null;

// 渲染当前流式消息（节流定时器与结束时统一调用；内含滚动到底部，不影响贴底）
function renderStreamingMessage() {
    if (!streamingMessageEl) return;
    var messageBody = streamingMessageEl.querySelector('.message-body');
    if (messageBody && streamingMessageEl._contentBuffer !== undefined) {
        messageBody.innerHTML = renderMarkdown(streamingMessageEl._contentBuffer);
        scrollToBottom();
    }
}

// 流式结束/切换时强制渲染剩余内容（清空节流定时器）
function flushStreamingRender() {
    if (_streamRenderTimer) {
        clearTimeout(_streamRenderTimer);
        _streamRenderTimer = null;
    }
    renderStreamingMessage();
}

function updateStreamingContent(content) {
    hideRetryNotice();
    if (!streamingMessageEl || streamingType !== 'assistant') {
        startStreamingMessage('assistant');
        streamingMessageEl._contentBuffer = '';
    }
    if (streamingMessageEl) {
        streamingMessageEl._contentBuffer += content;
        // 节流渲染：chunk 高频到达时合并（约 80ms 一次），避免全量重渲染卡顿
        if (_streamRenderTimer) return;
        _streamRenderTimer = setTimeout(function () {
            _streamRenderTimer = null;
            renderStreamingMessage();
        }, 80);
    }
}

function updateThinking(content) {
    if (!streamingMessageEl || streamingType !== 'thinking') {
        startStreamingMessage('thinking');
        streamingMessageEl._contentBuffer = '';
    } else {
        if (!streamingMessageEl._contentBuffer) {
            streamingMessageEl._contentBuffer = '';
        }
    }
    if (streamingMessageEl) {
        streamingMessageEl._contentBuffer += content;
        // 节流渲染：chunk 高频到达时合并，避免全量重渲染卡顿
        if (_streamRenderTimer) return;
        _streamRenderTimer = setTimeout(function () {
            _streamRenderTimer = null;
            renderStreamingMessage();
        }, 80);
    }
}

function updateToolCall(dataStr) {
    try {
        var data = JSON.parse(dataStr);
        if (!streamingMessageEl || streamingType !== 'tool' || !streamingMessageEl.querySelector('.tool-args')) {
            startStreamingMessage('tool');
            var icon = getToolIcon(data.name || 'unknown');
            streamingMessageEl.innerHTML =
                '<div class="message-content">' +
                    '<div class="tool-row">' +
                        '<span class="tool-icon">' + icon + '</span>' +
                        '<span class="tool-name">' + (data.name || 'unknown') + '</span>' +
                        '<span class="tool-args">' + escapeHtml(getToolArgsSummary(data.name, data.args || {})) + '</span>' +
                    '</div>' +
                    '<div class="tool-detail"><pre></pre></div>' +
                '</div>';
        }
        var detail = streamingMessageEl.querySelector('.tool-detail pre');
        if (detail) {
            detail.textContent = data.result || '';
        }
    } catch(e) {
        console.log('updateToolCall error:', e);
    }
}

// Token 统计文本解析与行内展示（悬浮卡已移除，仅保留行内摘要）
var TOKEN_STAT_FIELDS = [
    { key: '总', field: 'total' },
    { key: '输入', field: 'input' },
    { key: '输出', field: 'output' },
    { key: '缓存命中率', field: 'cacheRate' },
    { key: '缓存命中', field: 'cacheHit' },
    { key: '缓存未命中', field: 'cacheMiss' },
    { key: '缓存写入', field: 'cacheWrite' },
    { key: '思考过程', field: 'thinking' },
    { key: '回复内容', field: 'reply' }
];

// 解析统计文本为结构化数据；纯数字存为数值，非数字（如「未上报」）存到 *Text
function parseTokenSummary(text) {
    if (!text) return null;
    var data = {};
    for (var i = 0; i < TOKEN_STAT_FIELDS.length; i++) {
        var it = TOKEN_STAT_FIELDS[i];
        // 冒号必须紧跟字段名，避免「缓存命中率」被「缓存命中」误匹配
        var m = String(text).match(new RegExp(it.key + '\\s*[:：]\\s*([^,，]+)'));
        if (!m) continue;
        var raw = m[1].trim();
        if (/^\d+$/.test(raw)) {
            data[it.field] = parseInt(raw, 10);
        } else {
            data[it.field + 'Text'] = raw;
        }
    }
    if (data.total === undefined && data.input === undefined) return null;
    return data;
}

function fmtTokenNum(n) {
    if (n === undefined || n === null || isNaN(n)) return '—';
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// 状态栏内联文案：只保留「总 / 输入 / 输出」三项
function buildTokenInlineText(text) {
    // 积分消耗文案（后端已完成格式化，如「消耗: 18.36 积分」）直接透传，不走 Token 字段解析
    if (text && String(text).indexOf('消耗') === 0) return String(text).trim();
    var d = parseTokenSummary(text);
    if (!d) return '';
    var parts = [];
    if (d.total !== undefined) parts.push('总 ' + fmtTokenNum(d.total));
    if (d.input !== undefined) parts.push('输入 ' + fmtTokenNum(d.input));
    if (d.output !== undefined) parts.push('输出 ' + fmtTokenNum(d.output));
    if (!parts.length) return '';
    return 'Token统计: ' + parts.join(' ');
}

function showCompletion(type, tokens) {
    // 强制渲染流式剩余内容（节流缓冲的最后一批），保证内容完整
    flushStreamingRender();
    if (streamingMessageEl && streamingType === 'thinking') {
        finalizeThinkingMessage();
    }
    
    var container = document.getElementById('chatMessages');
    var hasCompletion = container.querySelector('.completion-section');
    
    if (type === 'stopped') {
        // 任务被手动停止：始终新建一个独立的完成气泡，不要回退嵌进上面的工具气泡里（否则会粘连）
        var messageDiv = document.createElement('div');
        messageDiv.className = 'message assistant';
        var statusText = '✓ 任务已停止';
        messageDiv.innerHTML = '<div class="message-content"><div class="completion-section" style="display:block;"><span class="check">' + statusText + '</span></div></div>';
        container.appendChild(messageDiv);
        container.scrollTop = container.scrollHeight;
        const run_btn = document.getElementById('runBtn');
        run_btn.textContent = '执行';
    } else {
        var target = streamingMessageEl;
        if (!target) {
            var assistants = container.querySelectorAll('.message.assistant');
            if (assistants.length > 0) {
                target = assistants[assistants.length - 1];
            } else {
                var messages = container.querySelectorAll('.message');
                if (messages.length > 0) {
                    target = messages[messages.length - 1];
                }
            }
        }
        if (target) {
            var completionSection = target.querySelector('.completion-section');
            if (!completionSection) {
                var messageContent = target.querySelector('.message-content');
                if (messageContent) {
                    var cs = document.createElement('div');
                    cs.className = 'completion-section';
                    cs.style.display = 'block';
                    messageContent.appendChild(cs);
                    completionSection = cs;
                }
            }
            if (completionSection) {
                completionSection.style.display = 'block';
                var statusText = type === 'stopped' ? '✓ 任务已停止' : '✓ 任务完成';
                completionSection.innerHTML = '<span class="check">' + statusText + '</span>';
                if (tokens && type !== 'stopped') {
                    var tokenSafe = escapeHtml(tokens);
                    var tokenInline = escapeHtml(buildTokenInlineText(tokens)) || tokenSafe;
                    completionSection.innerHTML += '<span class="tokens" data-token-stat="' + tokenSafe + '">' + tokenInline + '</span>';
                }
                const run_btn = document.getElementById('runBtn');
                run_btn.textContent = '执行';
            }
        }
    }
    
    streamingMessageEl = null;
    streamingType = null;
    endRound();
    // 输出完成后确保滚动到底部，完整显示最新内容
    scrollToBottom();
}

function setStatus(text) {
    document.getElementById('statusText').textContent = text;
}

function setButtonsRunning(running) {
    isRunning = running;
    if (running) {
        isStopped = false;
    }
    document.getElementById('runBtn').disabled = running;
    document.getElementById('stopBtn').disabled = !running;
    document.getElementById('clearBtn').disabled = running;
    document.getElementById('modelSelect').disabled = running;
    // 自定义下拉按钮与隐藏 select 同步禁用；运行开始时收起展开的菜单
    var msBtn = document.getElementById('modelSelectBtn');
    if (msBtn) msBtn.disabled = running;
    if (running) closeModelMenu();
}

var _codeRefStore = {};
var _codeRefCounter = 0;

// ====== 多模态附件管理 ======
var _attachments = [];  // [{filename, mime, size, path}]

function selectFiles() {
    if (window.chat_bridge && typeof window.chat_bridge.selectFiles === 'function') {
        window.chat_bridge.selectFiles();
    } else {
        addMessage('info', '文件选择功能不可用');
    }
}

function onFilesSelected(jsonStr) {
    try {
        var files = JSON.parse(jsonStr);
    } catch(e) {
        addMessage('info', '解析文件信息失败');
        return;
    }
    // 文件大小上限（按类型区分，单位字节）
    var MAX_IMAGE_BYTES = 5 * 1024 * 1024;    // 图片：5MB
    var MAX_PDF_BYTES = 20 * 1024 * 1024;     // PDF：20MB
    var MAX_TEXT_BYTES = 2 * 1024 * 1024;     // 文本类：2MB
    var MAX_OTHER_BYTES = 10 * 1024 * 1024;   // 其他：10MB

    for (var i = 0; i < files.length; i++) {
        var f = files[i];
        // 文件大小校验
        var maxBytes = MAX_OTHER_BYTES;
        if (f.mime && f.mime.startsWith('image/')) maxBytes = MAX_IMAGE_BYTES;
        else if (f.mime === 'application/pdf' || (f.filename && f.filename.toLowerCase().endsWith('.pdf'))) maxBytes = MAX_PDF_BYTES;
        else if (_isTextAttach(f.mime || '', f.filename || '')) maxBytes = MAX_TEXT_BYTES;

        if (f.size > maxBytes) {
            addMessage('info', '文件过大已跳过（' + _formatSize(f.size) + ' > 上限 ' + _formatSize(maxBytes) + '）：' + f.filename);
            continue;
        }
        if (f.size === 0) {
            addMessage('info', '文件为空已跳过：' + f.filename);
            continue;
        }
        _attachments.push({
            filename: f.filename,
            mime: f.mime,
            size: f.size,
            path: f.path
        });
    }
    renderAttachList();
}

function _isTextAttach(mime, filename) {
    var name = (filename || '').toLowerCase();
    if (mime.startsWith('text/')) return true;
    var textExts = ['.txt', '.md', '.json', '.csv', '.log', '.xml', '.yaml', '.yml', '.ini', '.py', '.js', '.c', '.h', '.cpp'];
    for (var i = 0; i < textExts.length; i++) {
        if (name.endsWith(textExts[i])) return true;
    }
    return false;
}

function _formatSize(bytes) {
    if (bytes < 1024) return bytes + 'B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + 'KB';
    return (bytes / (1024 * 1024)).toFixed(1) + 'MB';
}

function renderAttachList() {
    var box = document.getElementById('attachList');
    if (!box) return;
    box.innerHTML = _attachments.map(function(a, i) {
        var isImg = a.mime && a.mime.startsWith('image/');
        var icon = isImg ? '🖼' :
                   (a.filename && a.filename.toLowerCase().endsWith('.pdf') ? '📄' : '📄');
        var inner = icon + ' ' + escapeHtml(a.filename);
        // 本地图片显示真实缩略图（加载失败自动回退为图标）
        if (isImg && a.path) {
            var fileUrl = 'file:///' + String(a.path).replace(/\\/g, '/');
            inner = '<img class="attach-thumb" src="' + encodeURI(fileUrl) +
                    '" onerror="this.outerHTML=\'🖼\'">' +
                    escapeHtml(a.filename);
        }
        return '<span class="attach-chip" style="white-space:nowrap">' + inner +
               '<span class="attach-rm" onclick="removeAttach(' + i + ')" title="移除">×</span>' +
               '</span>';
    }).join('');
}

function removeAttach(i) {
    _attachments.splice(i, 1);
    renderAttachList();
}

// ====== 粘贴图片：直接变成附件 chip ======

// 把剪贴板文本插入输入框（QtWebEngine 下 event.clipboardData 文本不可靠，走原生桥）
function _insertClipboardText() {
    if (window.parent && window.parent.clipboard_bridge) {
        window.parent.clipboard_bridge.readText(function(text) {
            if (text) {
                document.execCommand('insertText', false, text);
            }
        });
    }
}

// 通过 paste 事件自带的 clipboardData 上传图片文件（浏览器标准路径）
function _uploadPastedImageFiles(files) {
    for (var i = 0; i < files.length; i++) {
        (function(file) {
            var mime = file.type || 'image/png';
            var reader = new FileReader();
            reader.onload = function() {
                var b64 = String(reader.result || '').split(',')[1] || '';
                if (window.chat_bridge && typeof window.chat_bridge.attachImageBase64 === 'function') {
                    window.chat_bridge.attachImageBase64(mime, b64, function(ok) {
                        if (!ok) addMessage('info', '粘贴图片保存失败');
                    });
                } else {
                    addMessage('info', '当前环境不支持粘贴图片');
                }
            };
            reader.readAsDataURL(file);
        })(files[i]);
    }
}

// 处理粘贴中的图片/文件：命中返回 true（含异步原生路径），无可用内容返回 false
function _handlePastedImages(e) {
    // 1) paste 事件自带的图片文件（截图 / 网页复制的图片）
    var files = [];
    if (e && e.clipboardData && e.clipboardData.items) {
        for (var i = 0; i < e.clipboardData.items.length; i++) {
            var item = e.clipboardData.items[i];
            if (item.kind === 'file' && item.type && item.type.indexOf('image/') === 0) {
                var f = item.getAsFile();
                if (f) files.push(f);
            }
        }
    }
    if (files.length > 0) {
        _uploadPastedImageFiles(files);
        return true;
    }
    // 2) Qt 原生剪贴板（截图位图 / 资源管理器复制的文件），
    //    QtWebEngine 下 clipboardData 可能拿不到
    if (window.chat_bridge && typeof window.chat_bridge.attachClipboard === 'function') {
        window.chat_bridge.attachClipboard(function(ok) {
            if (!ok) _insertClipboardText();
        });
        return true;
    }
    return false;
}

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function(c) {
        return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
}

function insertCodeRef(codeContext) {
    var editor = document.getElementById('inputArea');
    if (!editor) return;
    editor.focus();
    var refId = 'ref_' + (++_codeRefCounter);
    _codeRefStore[refId] = codeContext;
    var fileName = codeContext.file_name || 'untitled';
    var label = '[@' + fileName + '#' + codeContext.start_line + '-' + codeContext.end_line + ']';
    var refSpan = document.createElement('span');
    refSpan.className = 'code-ref';
    refSpan.setAttribute('data-ref-id', refId);
    refSpan.setAttribute('contenteditable', 'false');
    refSpan.innerHTML = '<span class="ref-label">' + label + '</span><span class="ref-close" title="移除">&times;</span>';
    refSpan.querySelector('.ref-close').addEventListener('mousedown', function(e) {
        e.preventDefault();
        e.stopPropagation();
        delete _codeRefStore[refId];
        refSpan.remove();
    });
    refSpan.querySelector('.ref-label').addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        toggleCodePreview(refSpan, refId);
    });
    var sel = window.getSelection();
    if (sel.rangeCount > 0) {
        var range = sel.getRangeAt(0);
        range.deleteContents();
        range.insertNode(document.createTextNode('\u00A0'));
        range.collapse(false);
        range.insertNode(refSpan);
        range.setStartAfter(refSpan);
        range.insertNode(document.createTextNode('\u00A0'));
        range.collapse(false);
        sel.removeAllRanges();
        sel.addRange(range);
    } else {
        editor.appendChild(refSpan);
        editor.appendChild(document.createTextNode('\u00A0'));
    }
}

function toggleCodePreview(refSpan, refId) {
    var existing = document.getElementById('codePreviewPopup');
    if (existing) existing.remove();
    var ctx = _codeRefStore[refId];
    if (!ctx) return;
    var popup = document.createElement('div');
    popup.className = 'code-preview-popup';
    popup.id = 'codePreviewPopup';
    var header = ctx.file_path ? ctx.file_path : (ctx.file_name || '');
    header += ' : ' + ctx.start_line + '-' + ctx.end_line;
    popup.innerHTML = '<div class="preview-header"><span>' + header + '</span><span class="preview-close">&times;</span></div><div class="preview-code"></div>';
    popup.querySelector('.preview-code').textContent = ctx.selected_code;
    popup.querySelector('.preview-close').onclick = function() { popup.remove(); };
    document.body.appendChild(popup);
    var rect = refSpan.getBoundingClientRect();
    var popupTop = rect.bottom + 4;
    if (popupTop + 300 > window.innerHeight) {
        popupTop = rect.top - 304;
    }
    popup.style.left = Math.min(rect.left, window.innerWidth - 510) + 'px';
    popup.style.top = popupTop + 'px';
    setTimeout(function() {
        document.addEventListener('mousedown', function closePopup(ev) {
            if (!popup.contains(ev.target)) {
                popup.remove();
                document.removeEventListener('mousedown', closePopup);
            }
        });
    }, 0);
}

// contenteditable 节点 → 纯文本（含嵌套子元素）。
// 输入框里的换行有两种 DOM 形态，都必须还原成 '\n'：
//   1) 文本节点中的字面 '\n'（pre-wrap 输入框里 Shift+Enter / insertLineBreak 插入的就是它）；
//   2) <br> 与块级元素（DIV/P/LI...）边界——粘贴多行文本时 execCommand('insertText')
//      会把 '\n' 转成这些结构，而 textContent 会把它们全部丢掉，
//      表现为"粘贴的内容发出去后换行丢失，手打的换行正常"。
function editableToText(node) {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent;
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    if (node.tagName === 'BR') return '\n';
    var out = '';
    for (var c = node.firstChild; c; c = c.nextSibling) out += editableToText(c);
    // 块级元素（换行后 Chromium 常把每行包进 DIV）末尾补一个换行边界；
    // 内部已以 <br> 结尾（块尾占位符）时不重复叠加，避免多出空行
    if (/^(DIV|P|PRE|LI|UL|OL|BLOCKQUOTE|H[1-6])$/.test(node.tagName) &&
        out.charAt(out.length - 1) !== '\n') {
        out += '\n';
    }
    return out;
}

// 输入内容统一清洗：Windows 剪贴板的 \r\n/\r 折叠为 \n，去掉 execCommand
// 换行占位用的零宽字符（\u200B/\uFEFF），不间断空格转普通空格。
function normalizeInputText(s) {
    return String(s)
        .replace(/\r\n?/g, '\n')
        .replace(/[\u200B\uFEFF]/g, '')
        .replace(/\u00A0/g, ' ');
}

function extractInputContent() {
    var editor = document.getElementById('inputArea');
    if (!editor) return { text: '', code_contexts: [], segments: [] };

    var segments = [];
    var textParts = [];
    var codeContexts = [];

    var child = editor.firstChild;
    while (child) {
        if (child.nodeType === Node.TEXT_NODE) {
            var text = normalizeInputText(child.textContent);
            textParts.push(text);
            if (text.trim()) {
                segments.push({ type: 'text', content: text });
            }
        } else if (child.nodeType === Node.ELEMENT_NODE) {
            if (child.classList && child.classList.contains('code-ref')) {
                var refId = child.getAttribute('data-ref-id');
                var ctx = _codeRefStore[refId];
                if (ctx) {
                    var fn = ctx.file_name || 'untitled';
                    var refText = '@' + fn + '#' + ctx.start_line + '-' + ctx.end_line;
                    textParts.push(refText);
                    codeContexts.push(ctx);
                    segments.push({ type: 'code_ref', context: ctx });
                }
            } else {
                var text = normalizeInputText(editableToText(child));
                textParts.push(text);
                if (text.trim()) {
                    segments.push({ type: 'text', content: text });
                }
            }
        }
        child = child.nextSibling;
    }

    var text = textParts.join('')
        .replace(/\n{3,}/g, '\n\n')   // <br> 与块边界叠加产生的多余空行压缩为一个空行
        .trim();
    return { text: text, code_contexts: codeContexts, segments: segments };
}

window.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'add_to_chat' && event.data.code_context) {
        insertCodeRef(event.data.code_context);
    }
});

function buildEnrichedMessage(segments) {
    var parts = [];
    var codeRefCount = 0;
    var lastSegmentType = null;

    var hasCodeRefs = segments.some(function(seg) {
        return seg.type === 'code_ref';
    });

    for (var i = 0; i < segments.length; i++) {
        var seg = segments[i];

        if (seg.type === 'text') {
            var textContent = seg.content.trim();
            if (textContent) {
                if (hasCodeRefs && (lastSegmentType === null || lastSegmentType === 'code_ref')) {
                    parts.push('### 用户请求');
                }
                parts.push(textContent);
                parts.push('');
            }
            lastSegmentType = 'text';
        } else if (seg.type === 'code_ref') {
            codeRefCount++;
            var ctx = seg.context;
            var fileName = ctx.file_name || 'untitled';
            var startLine = ctx.start_line || 0;
            var endLine = ctx.end_line || 0;
            var selectedCode = ctx.selected_code || '';
            var language = ctx.language || 'python';
            var lineInfo = (startLine && endLine) ? (startLine + '-' + endLine) : '';

            parts.push('### 代码引用');
            parts.push('> 来源：`' + fileName + '`，行号' + lineInfo);
            parts.push('```' + language);
            parts.push(selectedCode);
            parts.push('```');
            parts.push('');
            lastSegmentType = 'code_ref';
        }
    }

    if (codeRefCount > 0) {
        parts.push('注意：如果需要读取完整代码片段，请调用 read_code 工具。');
    }

    return parts.join('\n');
}

// 模型显示名：display_name 优先，缺失回退模型 id。
// 倍率不再拼进名称，单独存 option.dataset.ratio，由自定义下拉渲染为
// 「名称左对齐、倍率右对齐」的两端对齐布局
function buildModelLabel(model, fallbackName) {
    return model.display_name || fallbackName;
}

// ===== 自定义模型下拉（原生 option 不支持名称/倍率两端对齐排版） =====
// 隐藏的 <select id="modelSelect"> 仍是唯一状态源（value/options/change 事件），
// 按钮 modelSelectBtn 与菜单 modelMenu 只是它的视图。

function _currentModelOption() {
    var select = document.getElementById('modelSelect');
    if (!select) return null;
    return select.options[select.selectedIndex] || null;
}

// 用隐藏 select 的当前选项同步按钮显示（名称左、倍率右）
function syncModelSelectView() {
    var nameEl = document.getElementById('modelSelectName');
    var ratioEl = document.getElementById('modelSelectRatio');
    if (!nameEl || !ratioEl) return;
    var opt = _currentModelOption();
    nameEl.textContent = opt ? opt.textContent : '';
    var ratio = (opt && opt.dataset.ratio) ? opt.dataset.ratio : '';
    ratioEl.textContent = ratio;
    ratioEl.style.display = ratio ? '' : 'none';
}

function closeModelMenu() {
    var menu = document.getElementById('modelMenu');
    var btn = document.getElementById('modelSelectBtn');
    if (menu) menu.classList.remove('visible');
    if (btn) btn.classList.remove('open');
}

// 展开（每次按隐藏 select 的 options 重建菜单项）或收起
function toggleModelMenu(force) {
    var menu = document.getElementById('modelMenu');
    var btn = document.getElementById('modelSelectBtn');
    if (!menu || !btn || btn.disabled) return;
    var show = (typeof force === 'boolean') ? force : !menu.classList.contains('visible');
    if (!show) { closeModelMenu(); return; }
    var select = document.getElementById('modelSelect');
    menu.innerHTML = '';
    for (var i = 0; i < select.options.length; i++) {
        (function(opt) {
            var item = document.createElement('div');
            item.className = 'model-menu-item' + (select.value === opt.value ? ' selected' : '');
            var name = document.createElement('span');
            name.className = 'model-menu-name';
            name.textContent = opt.textContent;
            name.title = opt.textContent;
            var ratio = document.createElement('span');
            ratio.className = 'model-menu-ratio';
            ratio.textContent = opt.dataset.ratio || '';
            if (!opt.dataset.ratio) ratio.style.display = 'none';
            item.appendChild(name);
            item.appendChild(ratio);
            item.addEventListener('click', function(ev) {
                ev.stopPropagation();
                if (select.value !== opt.value) {
                    select.value = opt.value;
                    // 手动赋值不触发 change，派发事件以复用既有切换逻辑
                    select.dispatchEvent(new Event('change'));
                }
                closeModelMenu();
            });
            menu.appendChild(item);
        })(select.options[i]);
    }
    menu.classList.add('visible');
    btn.classList.add('open');
}

// 从后端获取模型列表并填充select
async function loadModelsList() {
    console.log('loadModelsList called');
    if (window.chat_bridge && window.chat_bridge.getModelsList) {
        try {
            // QWebChannel可能返回Promise，需要await
            var resultJson = await window.chat_bridge.getModelsList();

            // QWebChannel会自动将JSON字符串解析为对象，所以需要检查类型
            var result;
            if (typeof resultJson === 'string') {
                result = JSON.parse(resultJson);
            } else if (typeof resultJson === 'object') {
                result = resultJson;
            } else {
                console.error('Unexpected result type:', typeof resultJson);
                return;
            }

            if (result.success && result.data && result.data.list) {
                var modelSelect = document.getElementById('modelSelect');
                if (!modelSelect) {
                    console.error('modelSelect element not found');
                    return;
                }

                // 清空现有选项
                modelSelect.innerHTML = '';

                // 获取模型列表
                var models = result.data.list;

                // 按sort_order排序（越大越靠前）
                models.sort(function(a, b) {
                    return (b.sort_order || 0) - (a.sort_order || 0);
                });

                // 填充选项
                models.forEach(function(model) {
                    var option = document.createElement('option');
                    // 构建模型标识：alias为空时使用"twen"，否则使用"twen/alias"
                    var modelId = model.alias ? (softType+'/' + model.alias) : softType;
                    option.value = modelId;
                    option.textContent = buildModelLabel(model, modelId);
                    option.title = option.textContent;
                    // 倍率单独存放（服务端已格式化，如 "2.50x"；缺失存空串），供下拉两端对齐渲染
                    option.dataset.ratio = (model.ratio_text === null || model.ratio_text === undefined)
                        ? '' : String(model.ratio_text).trim();
                    modelSelect.appendChild(option);
                });

                // 默认模型：优先取历史选择，无历史则取 is_default 为 true 的模型
                var defaultModel = localStorage.aimodel_val || null;
                if (!defaultModel) {
                    for (var i = 0; i < models.length; i++) {
                        if (models[i].is_default) {
                            var dm = models[i];
                            defaultModel = dm.alias ? (softType+'/' + dm.alias) : softType;
                            break;
                        }
                    }
                }
                // 兜底：无历史也无 is_default 时取第一个
                if (!defaultModel && modelSelect.options.length > 0) {
                    defaultModel = modelSelect.options[0].value;
                }
                console.log('defaultModel:', defaultModel);
                if (defaultModel) {
                    modelSelect.value = defaultModel;
                    window.currentModel = defaultModel;
                    console.log('Default model selected:', defaultModel);
                }
                // 列表就绪：解除初始禁用并同步按钮显示（名称+倍率）
                var msBtn = document.getElementById('modelSelectBtn');
                if (msBtn) msBtn.disabled = false;
                syncModelSelectView();

            } else {
                console.error('Failed to load models:', result.error || 'Unknown error');
                // 显示错误提示
                var modelSelect = document.getElementById('modelSelect');
                if (modelSelect) {
                    modelSelect.innerHTML = '<option value="">加载失败</option>';
                }
                var msBtn = document.getElementById('modelSelectBtn');
                if (msBtn) msBtn.disabled = false;
                syncModelSelectView();
            }
        } catch (e) {
            console.error('Error loading models list:', e);
            // 显示错误提示
            var modelSelect = document.getElementById('modelSelect');
            if (modelSelect) {
                modelSelect.innerHTML = '<option value="">加载失败</option>';
            }
        }
    } else {
        console.log('chat_bridge or getModelsList not available yet');
        // 如果chat_bridge还没准备好，延迟重试
        setTimeout(loadModelsList, 500);
    }
}

// 切换模型
async function switchModel(modelName) {
    console.log('switchModel called:', modelName);
    if (window.chat_bridge && window.chat_bridge.switchModel) {
        try {
            // QWebChannel可能返回Promise，需要await
            var resultJson = await window.chat_bridge.switchModel(modelName);
            console.log('switchModel result:', resultJson, 'type:', typeof resultJson);

            // QWebChannel会自动将JSON字符串解析为对象，所以需要检查类型
            var result;
            if (typeof resultJson === 'string') {
                result = JSON.parse(resultJson);
            } else if (typeof resultJson === 'object') {
                result = resultJson;
            } else {
                console.error('Unexpected result type:', typeof resultJson);
                return;
            }

            if (result.success) {
                console.log('Model switched successfully to:', result.model);
                localStorage.aimodel_val = modelName
                // 显示切换成功提示
                addMessage('info', '已切换到模型: ' + getModelDisplayName(result.model));
                // 更新当前模型状态
                window.currentModel = result.model;
            } else {
                console.error('Failed to switch model:', result.error);
                addMessage('error', '切换模型失败: ' + result.error);
                // 恢复之前的选项
                var modelSelect = document.getElementById('modelSelect');
                if (modelSelect) {
                    modelSelect.value = window.currentModel || modelSelect.options[0].value;
                    syncModelSelectView();
                }
            }
        } catch (e) {
            console.error('Error switching model:', e);
            addMessage('error', '切换模型失败: ' + e.message);
            // 恢复之前的选项
            var modelSelect = document.getElementById('modelSelect');
            if (modelSelect) {
                modelSelect.value = window.currentModel || modelSelect.options[0].value;
            }
        }
    } else {
        console.log('chat_bridge or switchModel not available');
    }
}

// 获取模型的显示名称
function getModelDisplayName(modelId) {
    var modelSelect = document.getElementById('modelSelect');
    if (!modelSelect) {
        return modelId;
    }
    for (var i = 0; i < modelSelect.options.length; i++) {
        if (modelSelect.options[i].value === modelId) {
            return modelSelect.options[i].textContent;
        }
    }
    return modelId;
}

// 保存当前选中的模型（用于恢复）
window.currentModel = null;

// 获取选中的模型类型
function getSelectedModel() {
    var modelSelect = document.getElementById('modelSelect');
    if (modelSelect) {
        // 更新当前模型
        window.currentModel = modelSelect.value;
        return modelSelect.value;
    }
    return 'haoda'; // 默认模型
}

// 为输出区域生成带代码引用标签的显示 HTML
// 将代码上下文数据直接编码到 data 属性中，不依赖全局 _codeRefStore
function buildDisplayHtml(segments) {
    var html = '';
    for (var i = 0; i < segments.length; i++) {
        var seg = segments[i];
        if (seg.type === 'text') {
            var textContent = seg.content.replace(/\u00A0/g, ' ').trim();
            if (textContent) {
                html += escapeHtml(textContent);
            }
        } else if (seg.type === 'code_ref') {
            var ctx = seg.context;
            var fileName = ctx.file_name || 'untitled';
            var label = '@' + fileName + '#' + ctx.start_line + '-' + ctx.end_line;
            // 将代码上下文编码为 JSON 存储在 data 属性中
            var ctxJson = escapeHtml(JSON.stringify(ctx));
            html += '<span class="msg-code-ref" data-ctx="' + ctxJson + '" onclick="toggleMsgCodePreview(this)">' +
                    '<span class="msg-ref-icon">📎</span>' +
                    '<span class="msg-ref-label">' + escapeHtml(label) + '</span>' +
                    '</span>';
        }
    }
    return html;
}

function toggleMsgCodePreview(el) {
    var existing = document.getElementById('codePreviewPopup');
    if (existing) existing.remove();
    var ctxJson = el.getAttribute('data-ctx');
    var ctx = null;
    try {
        ctx = JSON.parse(ctxJson);
    } catch(e) {}
    if (!ctx) return;
    var popup = document.createElement('div');
    popup.className = 'code-preview-popup';
    popup.id = 'codePreviewPopup';
    var header = ctx.file_path ? ctx.file_path : (ctx.file_name || '');
    header += ' : ' + ctx.start_line + '-' + ctx.end_line;
    popup.innerHTML = '<div class="preview-header"><span>' + escapeHtml(header) + '</span><span class="preview-close">&times;</span></div><div class="preview-code"></div>';
    popup.querySelector('.preview-code').textContent = ctx.selected_code;
    popup.querySelector('.preview-close').onclick = function() { popup.remove(); };
    document.body.appendChild(popup);
    var rect = el.getBoundingClientRect();
    var popupTop = rect.bottom + 4;
    if (popupTop + 300 > window.innerHeight) {
        popupTop = rect.top - 304;
    }
    popup.style.left = Math.min(rect.left, window.innerWidth - 510) + 'px';
    popup.style.top = popupTop + 'px';
    setTimeout(function() {
        document.addEventListener('mousedown', function closePopup(ev) {
            if (!popup.contains(ev.target)) {
                popup.remove();
                document.removeEventListener('mousedown', closePopup);
            }
        });
    }, 0);
}

function addUserMessageWithHtml(htmlContent) {
    var container = document.getElementById('chatMessages');
    var welcome = container.querySelector('.welcome');
    if (welcome) welcome.remove();

    var timestamp = formatTime();
    var div = document.createElement('div');
    div.className = 'message user';
    div.innerHTML =
        '<div class="avatar">' + AVATARS.user + '</div>' +
        '<div class="message-content">' +
            '<div class="message-header">' +
                '<span class="message-role">' + ROLE_NAMES.user + '</span>' +
                '<span class="message-time">' + timestamp + '</span>' +
            '</div>' +
            '<div class="message-body">' + htmlContent + '</div>' +
        '</div>';
    container.appendChild(div);
    scrollToBottom();
}

function runTask() {
    if(!sessionStorage.sessionid){
        alert("To continue logging in to the account.")
        return
    }
    console.log('runTask function called');
    // 发起新任务：恢复接收后端消息（正常不会处于结束态，这里做兜底）
    window.__aiSessionEnded = false;
    var content = extractInputContent();
    var text = content.text;
    console.log('input text:', text);
    if (!text && _attachments.length === 0) {
        addMessage('info', '请输入指令或附加文件。');
        return;
    }
    var editor = document.getElementById('inputArea');
    editor.innerHTML = '';
    _codeRefStore = {};
    _codeRefCounter = 0;

    // 组装最终文本（含代码引用）- 发送给后端
    var finalText = text;
    if (content.segments.length > 0) {
        finalText = buildEnrichedMessage(content.segments);
    }
    // 获取选中的模型
    var selectedModel = getSelectedModel();
    console.log('Selected model:', selectedModel);

    // 用户消息气泡：使用标签形式显示代码引用
    var hasCodeRefs = content.segments.some(function(seg) { return seg.type === 'code_ref'; });
    if (hasCodeRefs) {
        var displayHtml = buildDisplayHtml(content.segments);
        if (_attachments.length > 0) {
            var names = _attachments.map(function(a) { return a.filename; }).join(', ');
            displayHtml += '<br>📎 [' + escapeHtml(names) + ']';
        }
        addUserMessageWithHtml(displayHtml);
    } else {
        var displayMsg = text || ('已附加 ' + _attachments.length + ' 个文件');
        if (_attachments.length > 0) {
            var names = _attachments.map(function(a) { return a.filename; }).join(', ');
            displayMsg = (displayMsg ? displayMsg + '\n' : '') + '📎 [' + names + ']';
        }
        addMessage('user', displayMsg);
    }

    // 有附件走多模态 payload（JSON），无附件保持纯文本（向后兼容）
    var payloadToSend;
    if (_attachments.length > 0) {
        payloadToSend = JSON.stringify({
            text: finalText,
            attachments: _attachments,
            model: selectedModel
        });
    } else {
        payloadToSend = JSON.stringify({
            text: finalText,
            model: selectedModel
        });
    }
    // 清空附件
    _attachments = [];
    renderAttachList();

    console.log('chat_bridge:', window.chat_bridge);
    try {
        if (window.chat_bridge && window.chat_bridge.runAgentMultimodal) {
            console.log('Calling chat_bridge.runAgentMultimodal...');
            window.chat_bridge.runAgentMultimodal(payloadToSend);
            const run_btn = document.getElementById('runBtn');
            run_btn.textContent = '执行中';
        } else if (window.chat_bridge && window.chat_bridge.runAgent) {
            // 回退：旧版桥接不支持多模态，只能发文本
            console.log('Fallback to runAgent (attachments will be lost)');
            window.chat_bridge.runAgent(finalText);
            const run_btn = document.getElementById('runBtn');
            run_btn.textContent = '执行中';
        } else {
            console.log('chat_bridge or runAgent not available');
        }
    } catch (e) {
        console.log('Error calling runAgent:', e.message);
        addMessage('error', '发送失败: ' + e.message);
    }
}

function stopTask() {
    try {
        isStopped = true;
        for (var i = 0; i < pendingToolCallingEls.length; i++) {
            var el = pendingToolCallingEls[i];
            if (el && el.parentNode) {
                var nameEl = el.querySelector('.tool-name');
                var iconEl = el.querySelector('.tool-icon');
                var argsEl = el.querySelector('.tool-args');
                var toolName = nameEl ? nameEl.textContent : 'unknown';
                var icon = iconEl ? iconEl.textContent : '⚡';
                var summary = argsEl ? argsEl.textContent : '';
                el.className = 'message tool_calling cancelled';
                el.innerHTML =
                    '<div class="message-content">' +
                        '<div class="tool-row">' +
                            '<span class="tool-icon">' + icon + '</span>' +
                            '<span class="tool-name">' + toolName + '</span>' +
                            '<span class="tool-args">' + summary + '</span>' +
                            '<span class="tool-cancelled-tag">已取消</span>' +
                        '</div>' +
                    '</div>';
            }
        }
        pendingToolCallingEls = [];
        pendingToolCallingTimes = [];
        endStreaming();
        endRound();
        if (window.chat_bridge) {
            window.chat_bridge.stopAgent();
        }
    } catch (e) {
        console.error('stopTask error:', e);
    }
}

function newChat() {
    clearChat();
    try {
        if (window.chat_bridge && window.chat_bridge.newChat) {
            window.chat_bridge.newChat();
        }
    } catch (e) {
        console.log('newChat error:', e);
    }
}

/**
 * 结束本次会话（父页面点「×」并确认关闭时调用）。
 * 与「新对话」按钮的区别：这里还会中止正在执行的任务，并清空输入框与附件，
 * 让下次打开窗口时是彻底干净的新会话。
 */
function endAiAssistantSession() {
    // 置位后丢弃本轮任务的残留输出（stopTask 后后端仍可能补发停止/统计消息）
    window.__aiSessionEnded = true;
    try {
        if (isRunning) stopTask();
    } catch (e) {
        console.error('endAiAssistantSession stopTask error:', e);
    }
    try {
        var editor = document.getElementById('inputArea');
        if (editor) editor.innerHTML = '';
        _attachments = [];
        renderAttachList();
    } catch (e) {
        console.log('endAiAssistantSession 清理输入区失败:', e);
    }
    newChat();   // clearChat() + chat_bridge.newChat()（清空后端历史并重推主板描述）
}

function toggleSettings() {
    var panel = document.getElementById('settingsPanel');
    var overlay = document.getElementById('settingsOverlay');
    // 与历史记录面板互斥：打开设置时先关掉历史面板
    var hPanel = document.getElementById('historyPanel');
    var hOverlay = document.getElementById('historyOverlay');
    if (hPanel && hPanel.style.display === 'flex') {
        hPanel.style.display = 'none';
        hOverlay.style.display = 'none';
        historyPanelVisible = false;
    }
    if (panel.style.display === 'block') {
        panel.style.display = 'none';
        overlay.style.display = 'none';
    } else {
        panel.style.display = 'block';
        overlay.style.display = 'block';
    }
}

// ============================
// 上下文压缩阈值设置
// ============================

var _compressionThresholdSyncAttempts = 0;

function initCompressionThresholdSetting() {
    var select = document.getElementById('compressionThresholdSelect');
    if (!select) return;
    // 从 localStorage 恢复用户选择
    try {
        var saved = localStorage.getItem('compressionThreshold');
        if (saved) {
            select.value = String(saved);
        }
    } catch (e) {
        // localStorage 不可用时忽略
    }
    // 监听变化：持久化 + 同步到后端
    select.addEventListener('change', function(e) {
        var value = parseInt(e.target.value, 10);
        try { localStorage.setItem('compressionThreshold', String(value)); } catch (err) {}
        syncCompressionThresholdToBackend(value);
    });
    // 初始化时同步一次到后端（chat_bridge 可能尚未就绪，做有限重试）
    syncCompressionThresholdToBackend(parseInt(select.value, 10));
}

function syncCompressionThresholdToBackend(value) {
    _compressionThresholdSyncAttempts++;
    if (window.chat_bridge && window.chat_bridge.setContextCompressionThreshold) {
        try {
            window.chat_bridge.setContextCompressionThreshold(value);
            _compressionThresholdSyncAttempts = 0;
        } catch (e) {
            console.log('setContextCompressionThreshold error:', e);
        }
    } else if (_compressionThresholdSyncAttempts < 20) {
        // chat_bridge 还没准备好，稍后重试
        setTimeout(function() {
            syncCompressionThresholdToBackend(value);
        }, 500);
    }
}

// ============================
// 思考模式开关设置
// ============================

var _thinkingModeSyncAttempts = 0;

function initThinkingModeSetting() {
    var toggle = document.getElementById('thinkingModeToggle');
    if (!toggle) return;
    // 从 localStorage 恢复用户选择
    try {
        var saved = localStorage.getItem('thinkingMode');
        if (saved !== null) {
            toggle.checked = saved === '1';
        }
    } catch (e) {}
    // 监听变化：持久化 + 同步到后端
    toggle.addEventListener('change', function(e) {
        var value = e.target.checked;
        try { localStorage.setItem('thinkingMode', value ? '1' : '0'); } catch (err) {}
        syncThinkingModeToBackend(value);
    });
    // 初始化时同步一次到后端（chat_bridge 可能尚未就绪，做有限重试）
    syncThinkingModeToBackend(toggle.checked);
}

function syncThinkingModeToBackend(value) {
    _thinkingModeSyncAttempts++;
    if (window.chat_bridge && window.chat_bridge.setThinkingMode) {
        try {
            window.chat_bridge.setThinkingMode(!!value);
            _thinkingModeSyncAttempts = 0;
        } catch (e) {
            console.log('setThinkingMode error:', e);
        }
    } else if (_thinkingModeSyncAttempts < 20) {
        setTimeout(function() {
            syncThinkingModeToBackend(value);
        }, 500);
    }
}

// ============================
// 自定义右键菜单（复制、粘贴、全选）
// ============================

function showCustomContextMenu(e, target) {
    e.preventDefault();

    // 先移除旧菜单
    var oldMenu = document.getElementById('customContextMenu');
    if (oldMenu) oldMenu.remove();

    var menu = document.createElement('div');
    menu.id = 'customContextMenu';
    menu.style.cssText = 'position:fixed;z-index:10000;background:white;border:1px solid #d0d0d0;border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,0.15);padding:4px 0;min-width:140px;';
    menu.style.left = e.clientX + 'px';
    menu.style.top = e.clientY + 'px';
    
    var selectedText = window.getSelection().toString();
    var isInput = target.isContentEditable || target.tagName === 'TEXTAREA' || target.tagName === 'INPUT';
    
    function addMenuItem(label, shortcut, enabled, onClick) {
        var item = document.createElement('div');
        item.style.cssText = 'padding:6px 12px;display:flex;justify-content:space-between;align-items:center;font-size:13px;';
        if (enabled) {
            item.style.cursor = 'pointer';
            item.style.color = '#333';
            item.onmouseover = function() { this.style.background = '#e8f0fe'; };
            item.onmouseout = function() { this.style.background = 'white'; };
        } else {
            item.style.cursor = 'default';
            item.style.color = '#ccc';
        }
        item.onmousedown = function(ev) { ev.preventDefault(); ev.stopPropagation(); };
        item.onclick = function(ev) {
            if (!enabled) return;
            ev.preventDefault();
            ev.stopPropagation();
            onClick();
            removeMenu();
        };
        
        var labelSpan = document.createElement('span');
        labelSpan.textContent = label;
        item.appendChild(labelSpan);
        
        if (shortcut) {
            var shortcutSpan = document.createElement('span');
            shortcutSpan.textContent = shortcut;
            shortcutSpan.style.cssText = 'color:#999;font-size:11px;margin-left:20px;';
            item.appendChild(shortcutSpan);
        }
        
        menu.appendChild(item);
    }
    
    function addSeparator() {
        var sep = document.createElement('div');
        sep.style.cssText = 'height:1px;background:#e0e0e0;margin:4px 0;';
        menu.appendChild(sep);
    }
    
    addMenuItem('复制', 'Ctrl+C', selectedText.length > 0, function() {
        document.execCommand('copy');
        if (window.parent && window.parent.clipboard_bridge) {
            window.parent.clipboard_bridge.writeText(selectedText);
        }
    });
    
    if (isInput) {
        addMenuItem('粘贴', 'Ctrl+V', true, function() {
            target.focus();
            // 剪贴板是图片时直接变成附件 chip，否则插入文本
            if (!_handlePastedImages(null)) {
                _insertClipboardText();
            }
        });
    }
    
    addMenuItem('全选', 'Ctrl+A', true, function() {
        if (isInput) {
            target.focus();
        }
        document.execCommand('selectAll');
    });
    
    document.body.appendChild(menu);
    
    var rect = menu.getBoundingClientRect();
    if (rect.right > window.innerWidth) {
        menu.style.left = (window.innerWidth - rect.width - 10) + 'px';
    }
    if (rect.bottom > window.innerHeight) {
        menu.style.top = (window.innerHeight - rect.height - 10) + 'px';
    }
    
    function removeMenu() {
        var m = document.getElementById('customContextMenu');
        if (m) m.remove();
        document.removeEventListener('click', removeMenu);
    }
    
    setTimeout(function() {
        document.addEventListener('click', removeMenu);
    }, 0);
}

// ============================
// 事件监听初始化
// ============================

function initEventListeners() {
    // 输入框鼠标按下时，清除父文档（如串口监视器 #smOutput）中残留的选区。
    // 否则 QtWebEngine 的 IME 会把输入上下文绑在父文档的选区上，
    // 导致 iframe 内 contenteditable 无法输入（须点 Agent 外面才能恢复）。
    // mousedown 只覆盖点击路径；Tab / 程序性 focus / Alt+Tab 焦点恢复等
    // 不经鼠标的路径同样会踩中该问题，故下方 focus / window focus 一并清理。
    function _clearParentSelection() {
        try {
            if (window.parent && window.parent !== window && window.parent.getSelection) {
                var parentSel = window.parent.getSelection();
                if (parentSel && parentSel.toString().length > 0) {
                    parentSel.removeAllRanges();
                }
            }
        } catch (e) {}
    }
    var inputArea = document.getElementById('inputArea');
    if (inputArea) {
        inputArea.addEventListener('mousedown', function() {
            try {
                if (window.parent && window.parent !== window && window.parent.getSelection) {
                    var parentSel = window.parent.getSelection();
                    if (parentSel && parentSel.toString().length > 0) {
                        parentSel.removeAllRanges();
                    }
                }
            } catch (e) {}
        });
    }
    // 焦点进入输入框（Tab / focus_input 消息 / 程序性 focus() 等）时，
    // 与 mousedown 相同处理：先清父文档残留选区，避免 IME 上下文绑错。
    if (inputArea) {
        inputArea.addEventListener('focus', _clearParentSelection);
    }
    // 窗口焦点恢复（Alt+Tab 切回应用、从主页面点击回 chat frame）时，
    // 焦点可直接落回输入框而不触发 mousedown，同样清理一次。
    window.addEventListener('focus', _clearParentSelection);

    // 输入框键盘事件
    document.getElementById('inputArea').addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (!isRunning) {
                runTask();
            }
        } else if (e.key === 'Enter' && e.shiftKey) {
            e.preventDefault();
            document.execCommand('insertLineBreak');
        }
    });

    // 输入框粘贴事件：图片（截图/复制的图）→ 直接变成附件 chip；文本 → 原生桥插入
    document.getElementById('inputArea').addEventListener('paste', function(e) {
        e.preventDefault();
        if (!_handlePastedImages(e)) {
            _insertClipboardText();
        }
    });

    // 添加模型选择change事件监听器
    var modelSelect = document.getElementById('modelSelect');
    if (modelSelect) {
        modelSelect.addEventListener('change', function(e) {
            var selectedModel = e.target.value;
            if (isRunning) {
                e.target.value = window.currentModel || e.target.options[0].value;
                syncModelSelectView();
                return;
            }
            syncModelSelectView();
            console.log('Model selection changed to:', selectedModel);
            window.currentModel = selectedModel;
            // switchModel是异步函数，捕获可能的错误
            switchModel(selectedModel).catch(function(err) {
                console.error('switchModel error:', err);
            });
        });
    }

    // 自定义模型下拉：按钮开合 + 点击外部/Esc 关闭
    var modelSelectBtn = document.getElementById('modelSelectBtn');
    if (modelSelectBtn) {
        modelSelectBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleModelMenu();
        });
        document.addEventListener('click', function(e) {
            var wrap = document.getElementById('modelSelectWrap');
            if (wrap && !wrap.contains(e.target)) closeModelMenu();
        });
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') closeModelMenu();
        });
    }

    // 字体大小设置
    function applyFontSize(size) {
        var chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;
        chatMessages.style.fontSize = size + 'px';
        var messageBodies = chatMessages.querySelectorAll('.message-body');
        messageBodies.forEach(function(el) { el.style.fontSize = size + 'px'; });
        var thinkingContents = chatMessages.querySelectorAll('.thinking-content');
        thinkingContents.forEach(function(el) { el.style.fontSize = (size * 0.85) + 'px'; });
        var thinkingToggles = chatMessages.querySelectorAll('.thinking-toggle');
        thinkingToggles.forEach(function(el) { el.style.fontSize = (size * 0.85) + 'px'; });
        var toolDetails = chatMessages.querySelectorAll('.tool-detail pre');
        toolDetails.forEach(function(el) { el.style.fontSize = (size * 0.8) + 'px'; });
        var toolRows = chatMessages.querySelectorAll('.tool-row');
        toolRows.forEach(function(el) { el.style.fontSize = (size * 0.85) + 'px'; });
        var completionSections = chatMessages.querySelectorAll('.completion-section');
        completionSections.forEach(function(el) { el.style.fontSize = (size * 0.85) + 'px'; });
        var welcomeTexts = chatMessages.querySelectorAll('.welcome p');
        welcomeTexts.forEach(function(el) { el.style.fontSize = size + 'px'; });
        var welcomeH1s = chatMessages.querySelectorAll('.welcome h1');
        welcomeH1s.forEach(function(el) { el.style.fontSize = (parseInt(size) + 10) + 'px'; });
        document.getElementById('inputArea').style.fontSize = size + 'px';
        document.getElementById('statusBar').style.fontSize = size * 0.8 + 'px';
        if (window.chat_bridge && window.chat_bridge.updateFontSize) {
            window.chat_bridge.updateFontSize(parseInt(size));
        }
    }

    (function initFontSizeSetting() {
        var select = document.getElementById('fontSizeSelect');
        if (!select) return;
        // 从 localStorage 恢复用户选择
        try {
            var saved = localStorage.getItem('fontSize');
            if (saved) {
                select.value = String(saved);
            }
        } catch (e) {}
        var size = select.value;
        applyFontSize(size);
        select.addEventListener('change', function(e) {
            var size = e.target.value;
            try { localStorage.setItem('fontSize', String(size)); } catch (err) {}
            applyFontSize(size);
        });
    })();

    // 上下文压缩阈值设置
    initCompressionThresholdSetting();

    // 思考模式开关
    initThinkingModeSetting();

    // 消息滚动由流式渲染节流函数 renderStreamingMessage 内的 scrollToBottom()
    // 统一处理；不再使用已废弃的 DOMNodeInserted（每次 DOM 写入都触发，高频流式
    // 下带来额外开销，与白屏/卡顿相关）。

    // 消息内图片加载完成后重新滚动到底部（图片异步加载会撑高内容）
    document.getElementById('chatMessages').addEventListener('load', function(e) {
        if (e.target && e.target.tagName === 'IMG') {
            scrollToBottom();
        }
    }, true);

    // 全局右键菜单
    document.addEventListener('contextmenu', function(e) {
        showCustomContextMenu(e, e.target);
    });

    // 全局链接点击委托 - 用系统浏览器打开
    document.addEventListener('click', function(e) {
        var link = e.target.closest('a');
        if (!link) return;
        
        var url = link.getAttribute('href');
        if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
            e.preventDefault();
            if (window.parent && window.parent.system_opener) {
                window.parent.system_opener.open(url);
            }
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        initEventListeners();
    });
} else {
    initEventListeners();
}

// ============================
// 快捷提示词功能
// ============================

var PROMPT_TEMPLATES = [];
var promptPanelVisible = false;

function loadPromptTemplates() {
    if (window.chat_bridge && typeof window.chat_bridge.loadPrompts === 'function') {
        console.log('Calling chat_bridge.loadPrompts...');
        window.chat_bridge.loadPrompts();
    } else {
        console.warn('chat_bridge.loadPrompts not available, will retry later');
        setTimeout(loadPromptTemplates, 500);
    }
}

function initPromptPanel() {
    var body = document.getElementById('promptPanelBody');
    if (!body) return;
    var html = '';
    PROMPT_TEMPLATES.forEach(function(cat) {
        html += '<div class="prompt-category">';
        html += '<div class="prompt-category-title">' + escapeHtml(cat.category) + '</div>';
        var items = cat.items || [];
        var isGrid = (cat.category === '常用提示词' || cat.category === '快速上手');
        if (isGrid && items.length > 0) {
            // 5行6列表格渲染
            html += '<div class="prompt-grid">';
            for (var i = 0; i < items.length; i++) {
                html += '<div class="prompt-grid-cell" onclick="selectPrompt(this)" data-text="' + escapeHtml(items[i]) + '">';
                html += escapeHtml(items[i]);
                html += '</div>';
            }
            html += '</div>';
        } else {
            items.forEach(function(text) {
                html += '<div class="prompt-item" onclick="selectPrompt(this)" data-text="' + escapeHtml(text) + '">';
                html += '<span class="prompt-item-label">' + escapeHtml(text) + '</span>';
                html += '</div>';
            });
        }
        html += '</div>';
    });
    body.innerHTML = html;
}

function togglePromptPanel() {
    var panel = document.getElementById('promptPanel');
    if (!panel) return;
    promptPanelVisible = !promptPanelVisible;
    if (promptPanelVisible) {
        panel.classList.add('visible');
    } else {
        panel.classList.remove('visible');
    }
}

function selectPrompt(el) {
    var text = el.getAttribute('data-text') || '';
    if (!text) return;
    var inputArea = document.getElementById('inputArea');
    if (inputArea) {
        inputArea.focus();
        var existing = (inputArea.textContent || '').trim();
        if (existing && !existing.endsWith(' ')) {
            text = ' ' + text;
        }
        inputArea.textContent = existing + text;
        var len = inputArea.textContent.length;
        var sel = window.getSelection();
        var range = document.createRange();
        range.setStart(inputArea.firstChild || inputArea, len);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
    }
    // 判断是否属于"常用提示词"分类（grid布局），如果是则不关闭面板，方便连续拼接
    var isKeywordPrompt = el.classList.contains('prompt-grid-cell');
    if (isKeywordPrompt) {
        console.log('keyword prompt selected, keeping panel open');
    } else {
        console.log('closing panel');
        togglePromptPanel();
    }
}

document.addEventListener('click', function(e) {
    var panel = document.getElementById('promptPanel');
    var btn = document.getElementById('promptsBtn');
    if (!promptPanelVisible) return;
    if (!panel || !btn) return;
    var isInsidePanel = panel.contains(e.target);
    var isBtn = btn.contains(e.target);
    if (!isInsidePanel && !isBtn) {
        togglePromptPanel();
    }
});

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        loadPromptTemplates();
    });
} else {
    loadPromptTemplates();
}

// ============================
// ask_user 问答界面功能
// ============================

var askUserState = {};

function showAskUserUI(questions) {
    console.log('showAskUserUI called with questions:', questions);
    if (!questions || !Array.isArray(questions) || questions.length === 0) {
        console.error('Invalid questions:', questions);
        return;
    }

    var container = document.getElementById('chatMessages');
    var welcome = container.querySelector('.welcome');
    if (welcome) welcome.remove();

    askUserState = {};
    questions.forEach(function(q, idx) {
        askUserState[idx] = {
            selected: [],
            freeText: '',
            question: q.question
        };
    });

    var div = document.createElement('div');
    div.className = 'ask-user-container';
    div.id = 'askUserContainer';

    var html = '<div class="ask-user-header">' +
        '<span class="ask-user-icon">❓</span>' +
        '<span class="ask-user-title">AI 需要您的回答</span>' +
        '</div>';

    questions.forEach(function(q, qIdx) {
        var multiSelect = q.multi_select || false;
        var allowFreeform = q.allow_freeform !== false;
        var options = q.options || [];

        html += '<div class="ask-user-question" data-question-index="' + qIdx + '" data-multi-select="' + multiSelect + '">';
        html += '<div class="ask-user-question-text">' + escapeHtml(q.question) + '</div>';

        if (options.length > 0) {
            html += '<div class="ask-user-options">';
            options.forEach(function(opt, optIdx) {
                var controlClass = multiSelect ? 'ask-user-option-checkbox' : 'ask-user-option-radio';
                var recommendedClass = opt.recommended ? ' recommended' : '';
                var badge = opt.recommended ? '<span class="ask-user-option-badge">推荐</span>' : '';
                var descHtml = opt.description ? '<div class="ask-user-option-desc">' + escapeHtml(opt.description) + '</div>' : '';

                html += '<div class="ask-user-option' + recommendedClass + '" ' +
                    'data-question-index="' + qIdx + '" ' +
                    'data-option-index="' + optIdx + '" ' +
                    'data-option-label="' + escapeHtml(opt.label) + '" ' +
                    'onclick="toggleAskUserOption(this)">' +
                    '<div class="' + controlClass + '"></div>' +
                    '<div class="ask-user-option-content">' +
                    '<div class="ask-user-option-label">' + escapeHtml(opt.label) + badge + '</div>' +
                    descHtml +
                    '</div></div>';
            });
            html += '</div>';
        }

        if (allowFreeform) {
            html += '<div class="ask-user-freeform">' +
                '<label class="ask-user-freeform-label">' + (options.length > 0 ? '或输入自定义回答：' : '请输入您的回答：') + '</label>' +
                '<textarea class="ask-user-freeform-input" ' +
                'data-question-index="' + qIdx + '" ' +
                'placeholder="在此输入..." ' +
                'oninput="updateAskUserFreeform(this)"></textarea>' +
                '</div>';
        }

        html += '</div>';
    });

    html += '<div class="ask-user-actions">' +
        '<button class="ask-user-btn ask-user-btn-skip" onclick="skipAskUser()">跳过</button>' +
        '<button class="ask-user-btn ask-user-btn-submit" onclick="submitAskUser()">确认回答</button>' +
        '</div>';

    div.innerHTML = html;
    container.appendChild(div);
    scrollToBottom();

    var inputArea = document.getElementById('inputArea');
    if (inputArea) {
        inputArea.setAttribute('data-placeholder', '请先回答上面的问题...');
    }
}

function toggleAskUserOption(el) {
    var qIdx = parseInt(el.getAttribute('data-question-index'));
    var optLabel = el.getAttribute('data-option-label');
    var questionEl = el.closest('.ask-user-question');
    var multiSelect = questionEl.getAttribute('data-multi-select') === 'true';

    if (!askUserState[qIdx]) return;

    if (multiSelect) {
        var idx = askUserState[qIdx].selected.indexOf(optLabel);
        if (idx >= 0) {
            askUserState[qIdx].selected.splice(idx, 1);
            el.classList.remove('selected');
        } else {
            askUserState[qIdx].selected.push(optLabel);
            el.classList.add('selected');
        }
    } else {
        var options = questionEl.querySelectorAll('.ask-user-option');
        options.forEach(function(opt) { opt.classList.remove('selected'); });
        askUserState[qIdx].selected = [optLabel];
        el.classList.add('selected');
    }
}

function updateAskUserFreeform(el) {
    var qIdx = parseInt(el.getAttribute('data-question-index'));
    if (askUserState[qIdx]) {
        askUserState[qIdx].freeText = el.value.trim();
    }
}

function skipAskUser() {
    console.log('skipAskUser called');
    var answers = {};
    Object.keys(askUserState).forEach(function(idx) {
        var state = askUserState[idx];
        answers[state.question] = {
            selected: [],
            freeText: null,
            skipped: true
        };
    });
    finishAskUser(answers);
}

function submitAskUser() {
    console.log('submitAskUser called');
    var answers = {};
    var hasAnswer = false;

    Object.keys(askUserState).forEach(function(idx) {
        var state = askUserState[idx];
        var freeText = state.freeText || null;
        var selected = state.selected || [];
        var skipped = selected.length === 0 && !freeText;

        answers[state.question] = {
            selected: selected,
            freeText: freeText,
            skipped: skipped
        };

        if (!skipped) hasAnswer = true;
    });

    if (!hasAnswer) {
        alert("Answer at least one question or click on it «Pass over», skip all the questions.");
        return;
    }

    finishAskUser(answers);
}

function finishAskUser(answers) {
    console.log('finishAskUser called with answers:', answers);

    var container = document.getElementById('askUserContainer');
    if (container) container.remove();

    var inputArea = document.getElementById('inputArea');
    if (inputArea) {
        inputArea.setAttribute('data-placeholder', '输入指令... (Shift+Enter换行，Enter发送)');
    }

    var answersJson = JSON.stringify({ answers: answers });
    try {
        if (window.chat_bridge && window.chat_bridge.provideAnswer) {
            console.log('Sending answers to backend:', answersJson);
            window.chat_bridge.provideAnswer(answersJson);
        } else {
            console.error('chat_bridge.provideAnswer not available');
        }
    } catch (e) {
        console.error('Error sending answers:', e);
    }
}

// ============================
// 历史记录功能（服务端历史会话）
// ============================
// 接口约定（logs/API会话.md）：
// - 列表/加载/删除均通过 chat_bridge 转发到服务端 /v1/user/* 接口
// - 加载历史会话后，后端复用该会话的 conversation_id，续写不新开会话
// - 最多展示 50 条

var historyPanelVisible = false;
var historyCurrentConversationId = '';   // 当前会话ID（用于标记"当前会话"）
var historyLoading = false;

function toggleHistoryPanel() {
    var panel = document.getElementById('historyPanel');
    var overlay = document.getElementById('historyOverlay');
    if (!panel || !overlay) return;
    if (panel.style.display !== 'flex') {
        // 打开前先确保设置面板关闭（互斥）
        var sPanel = document.getElementById('settingsPanel');
        var sOverlay = document.getElementById('settingsOverlay');
        if (sPanel && sPanel.style.display === 'block') {
            sPanel.style.display = 'none';
            sOverlay.style.display = 'none';
        }
        panel.style.display = 'flex';
        overlay.style.display = 'block';
        historyPanelVisible = true;
        loadHistoryList();
    } else {
        panel.style.display = 'none';
        overlay.style.display = 'none';
        historyPanelVisible = false;
    }
}

function _parseBridgeResult(resultJson) {
    // QWebChannel 可能自动把 JSON 字符串解析为对象，两种形式都兼容
    if (typeof resultJson === 'string') return JSON.parse(resultJson);
    return resultJson;
}

// ---- 历史会话结果回调 ----
// 后端 getConversations/loadConversation/deleteConversation 已改为异步执行
// （worker 线程跑协程），结果通过信号回传，避免主线程被网络请求阻塞 10~15s。
// 此处把信号连接到对应的处理函数。
var _historySignalsConnected = false;
function connectHistorySignals() {
    if (_historySignalsConnected) return;
    if (!window.chat_bridge) return;
    if (window.chat_bridge.conversations_result) {
        window.chat_bridge.conversations_result.connect(onConversationsResult);
    }
    if (window.chat_bridge.conversation_loaded) {
        window.chat_bridge.conversation_loaded.connect(onConversationLoaded);
    }
    if (window.chat_bridge.conversation_deleted) {
        window.chat_bridge.conversation_deleted.connect(onConversationDeleted);
    }
    _historySignalsConnected = true;
}

function onConversationsResult(resultJson) {
    historyLoading = false;
    var listEl = document.getElementById('historyList');
    if (!listEl) return;
    var result = _parseBridgeResult(resultJson);
    if (!result || !result.success) {
        listEl.innerHTML = '<div class="history-error">' +
            escapeHtml((result && result.error) || '加载失败') + '</div>';
        return;
    }
    historyCurrentConversationId = (result.data && result.data.current_conversation_id) || '';
    renderHistoryList((result.data && result.data.list) || []);
}

function onConversationLoaded(conversationId, resultJson) {
    var result = _parseBridgeResult(resultJson);
    if (!result || !result.success) {
        alert('加载历史会话失败：' + ((result && result.error) || '未知错误'));
        return;
    }
    historyCurrentConversationId = conversationId;
    renderRestoredConversation((result.data && result.data.messages) || []);
    if (historyPanelVisible) toggleHistoryPanel();
    scrollToBottom();
}

function onConversationDeleted(conversationId, resultJson) {
    var result = _parseBridgeResult(resultJson);
    if (!result || !result.success) {
        alert('删除失败：' + ((result && result.error) || '未知错误'));
        return;
    }
    var item = document.querySelector('.history-item[data-cid="' + conversationId + '"]');
    if (item && item.parentNode) item.parentNode.removeChild(item);
    var listEl = document.getElementById('historyList');
    if (listEl && !listEl.querySelector('.history-item')) {
        listEl.innerHTML = '<div class="history-empty">暂无历史会话</div>';
    }
    if (result.data && result.data.was_current) {
        historyCurrentConversationId = '';
        newChat();
    }
}

function loadHistoryList() {
    if (!sessionStorage.sessionid) {
        alert("To continue logging in to the account.");
        return;
    }
    if (historyLoading) return;
    if (!window.chat_bridge || !window.chat_bridge.getConversations) {
        document.getElementById('historyList').innerHTML =
            '<div class="history-error">后端桥接未就绪，请稍后重试</div>';
        return;
    }
    historyLoading = true;
    var listEl = document.getElementById('historyList');
    listEl.innerHTML = '<div class="history-loading">加载中...</div>';
    // 结果通过 conversations_result 信号异步回传（见 onConversationsResult），
    // 避免主线程被同步网络请求阻塞 10~15s。
    window.chat_bridge.getConversations();
}

function renderHistoryList(items) {
    var listEl = document.getElementById('historyList');
    if (!items.length) {
        listEl.innerHTML = '<div class="history-empty">暂无历史会话</div>';
        return;
    }
    var html = '';
    items.forEach(function(it) {
        var cid = String(it.conversation_id || '');
        // 会话ID为服务端生成的十六进制串，此处再做一次白名单校验，防止注入
        if (!/^[A-Za-z0-9_-]+$/.test(cid)) return;
        var isCurrent = (cid === historyCurrentConversationId);
        // 列表显示会话标题（服务端返回，为最后一次提问）；压缩空白成单行，避免多行标题撑爆列表
        var title = String(it.title || '(无标题)');
        title = title.replace(/\s+/g, ' ').trim() || '(无标题)';
        var meta = escapeHtml(it.last_at || '') +
            ' · ' + (it.task_count || 0) + '个任务 · ' + (it.request_count || 0) + '轮';
        html += '<div class="history-item' + (isCurrent ? ' current' : '') + '" data-cid="' + escapeHtml(cid) + '"' +
            ' onclick="loadHistoryConversation(\'' + cid + '\')">' +
            '<div class="history-item-main">' +
                '<div class="history-item-title" title="' + escapeHtml(title) + '">' + escapeHtml(title) +
                    (isCurrent ? '<span class="history-badge">当前会话</span>' : '') +
                '</div>' +
                '<div class="history-item-meta"><span>' + meta + '</span></div>' +
            '</div>' +
            '<button class="history-item-delete" title="删除该会话"' +
            ' onclick="deleteHistoryConversation(event, \'' + cid + '\')">🗑</button>' +
        '</div>';
    });
    listEl.innerHTML = html || '<div class="history-empty">暂无历史会话</div>';
}

// 从消息 content（字符串或多模态数组）中提取纯文本
function historyExtractText(content) {
    if (content === null || content === undefined) return '';
    if (typeof content === 'string') return content;
    if (Array.isArray(content)) {
        return content.map(function(p) {
            if (typeof p === 'string') return p;
            if (p && p.type === 'text') return p.text || '';
            return '';
        }).filter(Boolean).join('\n');
    }
    return '';
}

// 确认弹框：优先复用父页面 util.js 的自定义弹框（showConfirmDialog → Qt 弹框），
// 仅当父页面不可用（非 iframe 场景 / util.js 未加载 / 桥接未就绪）时回退原生 confirm。
function confirmWithCustomDialog(message) {
    try {
        var parentWin = window.parent;
        if (parentWin && parentWin !== window
            && parentWin.custom_select_window
            && typeof parentWin.showConfirmDialog === 'function') {
            return parentWin.showConfirmDialog(message).then(function(result) {
                return result === 'btn1';
            }, function() {
                return window.confirm(message);
            });
        }
    } catch (e) {
        console.warn('自定义确认弹框不可用，回退原生 confirm:', e);
    }
    return Promise.resolve(window.confirm(message));
}

async function loadHistoryConversation(conversationId) {
    if (!conversationId) return;
    if (!window.chat_bridge || !window.chat_bridge.loadConversation) {
        alert("Communication with the application has not yet been established. Try again later.");
        return;
    }
    // 点击的就是当前会话：无需重复加载
    if (conversationId === historyCurrentConversationId) {
        addMessage('info', '该会话就是当前会话，直接输入即可继续对话。');
        toggleHistoryPanel();
        return;
    }
    // 当前窗口已有对话内容时提示替换（原会话仍保留在服务端，可从历史记录再次打开）
    var container = document.getElementById('chatMessages');
    if (container && container.querySelector('.message')) {
        var confirmed = await confirmWithCustomDialog('加载该历史会话将替换当前对话窗口的内容，确定继续？');
        if (!confirmed) return;
    }
    // 结果通过 conversation_loaded 信号异步回传（见 onConversationLoaded）
    window.chat_bridge.loadConversation(conversationId);
}

// 将恢复的会话消息完整渲染到聊天窗口：用户提问、助手回复、工具调用与
// 工具结果全部展示，消息内容原样展示，不做改动。
// 分组结构与实时对话保持一致：
// - 用户消息 = 独立气泡
// - 两次用户消息之间的所有助手输出（文本 + 工具调用/结果）= 一个 round 分组
//   （round 头显示 🤖 助手，round 内的消息不再重复带头像）
function renderRestoredConversation(messages) {
    clearChat();
    var container = document.getElementById('chatMessages');

    // 先按 tool_call_id 收集工具结果，便于把「调用+结果」合成一条工具消息展示
    var toolResultById = {};
    (messages || []).forEach(function(m) {
        if (m && typeof m === 'object' && m.role === 'tool' && m.tool_call_id) {
            toolResultById[m.tool_call_id] = historyExtractText(m.content);
        }
    });

    var _removeWelcome = function() {
        var welcome = container.querySelector('.welcome');
        if (welcome) welcome.remove();
    };

    // round 内的助手文本消息：与实时流式消息结构一致（无头像、隐藏 header，
    // 由 round 头统一标识助手身份）
    var _appendAssistantBody = function(text) {
        var div = document.createElement('div');
        div.className = 'message assistant';
        div.innerHTML =
            '<div class="message-content">' +
                '<div class="message-header" style="display:none;">' +
                    '<span class="message-role">' + ROLE_NAMES.assistant + '</span>' +
                    '<span class="message-time">' + formatTime() + '</span>' +
                '</div>' +
                '<div class="message-body">' + renderMarkdown(text) + '</div>' +
            '</div>';
        roundContainer.querySelector('.round-content').appendChild(div);
    };

    var _appendToolRow = function(name, args, result) {
        var el = createMessageElement('tool', JSON.stringify({ name: name, args: args, result: result }), formatTime());
        roundContainer.querySelector('.round-content').appendChild(el);
    };

    (messages || []).forEach(function(m) {
        if (!m || typeof m !== 'object') return;
        // 单条消息渲染失败只跳过该条，不中断整个会话的恢复
        try {
            if (m.role === 'user') {
                // 用户消息是独立气泡；同时结束上一个助手 round，下一段助手输出开新分组
                endRound();
                _removeWelcome();
                var el = createMessageElement('user', historyExtractText(m.content), formatTime());
                container.appendChild(el);
                scrollToBottom();
            } else if (m.role === 'assistant') {
                var text = historyExtractText(m.content);
                var hasText = !!(text && text.trim());
                var calls = Array.isArray(m.tool_calls) ? m.tool_calls : [];
                if (!hasText && calls.length === 0) return;
                startRound();  // 同一任务内连续的助手输出归入同一 round（与实时对话一致）
                if (hasText) {
                    _appendAssistantBody(text);
                }
                calls.forEach(function(call) {
                    try {
                        var name = (call && call.function && call.function.name) || 'unknown';
                        var args = {};
                        try { args = JSON.parse((call.function && call.function.arguments) || '{}'); } catch (e) {}
                        var result = (call.id && toolResultById[call.id] !== undefined) ? toolResultById[call.id] : '';
                        _appendToolRow(name, args, result);
                    } catch (e) {
                        console.error('renderRestoredConversation tool call error:', e);
                    }
                });
                scrollToBottom();
            } else if (m.role === 'tool') {
                // 没有匹配到 tool_calls 的孤立工具结果（罕见）：放入当前 round
                var orphanId = m.tool_call_id;
                var matched = (messages || []).some(function(x) {
                    return x && typeof x === 'object' && Array.isArray(x.tool_calls)
                        && x.tool_calls.some(function(c) { return c && c.id === orphanId; });
                });
                if (!matched) {
                    startRound();
                    _appendToolRow(m.name || 'tool', {}, historyExtractText(m.content));
                    scrollToBottom();
                }
            }
        } catch (e) {
            console.error('renderRestoredConversation message error:', e);
        }
    });
    endRound();
}

function deleteHistoryConversation(event, conversationId) {
    event.stopPropagation();
    if (!conversationId) return;
    if (!window.chat_bridge || !window.chat_bridge.deleteConversation) {
        alert("Communication with the application has not yet been established. Try again later.");
        return;
    }
    var isCurrent = (conversationId === historyCurrentConversationId);
    var msgText = isCurrent
        ? '确定删除当前会话吗？\n删除后将开始新对话。'
        : '确定删除该历史会话吗？\n删除后将不再显示。';
    if (!confirm(msgText)) return;
    // 结果通过 conversation_deleted 信号异步回传（见 onConversationDeleted）
    window.chat_bridge.deleteConversation(conversationId);
}
