/*
 * ssh_file_manager.js
 * ---------------------------------------------------------------------------
 * 好搭 Vision 的远程文件管理器（基于 SFTP，复用 ssh_tool 的 SSH 连接）。
 *
 * 后端接口约定（由通用 SSH 工具 ssh_tool 提供，经 fmBridge 暴露）：
 *   window.fmBridge = {
 *       list(path)                              -> void  列出目录
 *       read(path)                              -> void  读取文本文件
 *       write(path, content)                    -> void  写入文本文件
 *       mkdir(parent, name)                     -> void  新建文件夹
 *       rename(oldPath, newName)                -> void  重命名/移动
 *       del(path)                               -> void  删除文件/目录
 *       onResult(cb)  : cb(action, status, payload)   payload 为 JSON 字符串
 *       onStatus(cb)  : cb(msg)                         操作提示
 *   }
 * 文件打开方式：点击文件时把远端内容下载到本地，由本地程序（系统默认软件）打开。
 * ---------------------------------------------------------------------------
 */
(function (global) {
    'use strict';

    var bridge = null;
    var initialized = false;

    // 当前浏览路径、当前选中文件
    var currentPath = '/root';
    var pendingEditPath = null;
    // 编辑器窗口缩放监听函数引用（用于关闭时移除）
    var _editorWinResizeHandler = null;

    // DOM 引用
    var $tree, $pathInput, $fileInput,
        $refreshBtn, $newDirBtn, $newFileBtn, $uploadBtn, $goBtn, $rootBtn;

    function el(id) { return document.getElementById(id); }

    // 延迟取用 fmBridge（QWebChannel 就绪后才挂载到 window）
    var callbacksBound = false;
    function ensureBridge() {
        if (!bridge && global.fmBridge) {
            bridge = global.fmBridge;
        }
        if (bridge && !callbacksBound) {
            bridge.onResult(function (action, status, payload) {
                handleResult(action, status, payload);
            });
            bridge.onStatus(function (msg) {
                toast(msg);
            });
            // 上传进度（单文件 / 目录 / 指定目录）：后端按已传体积百分比节流推送
            if (bridge.onProgress) {
                bridge.onProgress(function (action, percent, text) {
                    if (action === 'upload' || action === 'upload_dir' || action === 'upload_local_dir') {
                        showProgress(percent, text);
                    }
                });
            }
            callbacksBound = true;
        }
        return bridge;
    }

    function init(b) {
        if (initialized) return;
        bridge = b;
        initialized = true;

        $tree = el('fmTree');
        $pathInput = el('fmPathInput');
        $fileInput = el('fmFileInput');
        $refreshBtn = el('fmRefreshBtn');
        $newDirBtn = el('fmNewDirBtn');
        $newFileBtn = el('fmNewFileBtn');
        $uploadBtn = el('fmUploadBtn');
        $goBtn = el('fmGoBtn');
        $rootBtn = el('fmRootBtn');

        // 工具栏
        if ($refreshBtn) $refreshBtn.addEventListener('click', function () { refresh(); $refreshBtn.blur(); });
        if ($newDirBtn) $newDirBtn.addEventListener('click', function () { newDir(); $newDirBtn.blur(); });
        if ($newFileBtn) $newFileBtn.addEventListener('click', function () { newFile(); $newFileBtn.blur(); });
        // 路径跳转
        if ($goBtn) $goBtn.addEventListener('click', goPath);
        if ($pathInput) {
            $pathInput.value = currentPath;
            $pathInput.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') goPath();
            });
        }
        if ($rootBtn) $rootBtn.addEventListener('click', function () {
            currentPath = '/';
            syncPathInput();
            refresh();
        });

        // 文件树空白处右键：返回上一级 / 新建文件夹 / 新建文件 / 刷新 / 上传
        if ($tree) {
            $tree.addEventListener('contextmenu', function (e) {
                // 点到具体文件/文件夹行时不处理（由行内 contextmenu 处理）
                if (e.target.closest && e.target.closest('.fm-item')) return;
                e.preventDefault();
                e.stopPropagation();
                showTreeMenu(e.clientX, e.clientY);
            });
        }

        // 上传：交由后端弹出文件/目录选择对话框，走 SFTP 二进制传输（支持任意文件类型及文件夹）
        if ($uploadBtn) {
            $uploadBtn.addEventListener('click', function () {
                var b = ensureBridge();
                if (!b) { toast('文件管理器未就绪', true); return; }
                if (b.upload) b.upload(currentPath);
                else toast('上传功能未就绪（后端缺少 fm_upload）', true);
            });
        }

        ensureBridge();
        syncPathInput();
        refresh();
    }

    // 路径输入框与当前路径同步
    function syncPathInput() {
        if ($pathInput) $pathInput.value = currentPath;
    }

    // 按输入框内容跳转
    function goPath() {
        if (!$pathInput) return;
        var p = $pathInput.value.trim();
        if (!p) return;
        if (p.charAt(p.length - 1) !== '/' && p !== '/') p = p + '/';
        currentPath = p;
        refresh();
    }

    // ---- 后端结果分发 ----
    function handleResult(action, status, payload) {
        // 上传（完成 / 失败 / 取消）后收起进度条，避免残留
        if ((action === 'upload' || action === 'upload_dir' || action === 'upload_local_dir')
            && (status === 'ok' || status === 'error' || status === 'cancel')) {
            hideProgress();
        }
        var data = {};
        try { data = JSON.parse(payload || '{}'); } catch (e) { data = {}; }
        if (status === 'error') {
            if ($refreshBtn) $refreshBtn.classList.remove('fm-spin');
            if ($tree) $tree.classList.remove('fm-flashing');
            toast('操作失败: ' + payload, true);
            return;
        }
        if (action === 'list') {
            renderTree(data.path, data.items || []);
        } else if (action === 'read') {
            openEditorModal(data.path, data.content || '');
        } else if (action === 'write') {
            toast('已保存: ' + data.path);
            refresh();
        } else if (action === 'mkdir' || action === 'rename' || action === 'delete') {
            refresh();
        } else if (action === 'stat') {
            if (pendingChmodPath && data.path === pendingChmodPath) {
                var mp = pendingChmodPath;
                pendingChmodPath = null;
                promptChmod(mp, (typeof data.mode === 'number') ? oct(data.mode).replace(/^0/, '') : '755');
            } else {
                showPropsModal(data);
            }
        } else if (action === 'chmod') {
            toast('权限已更新: ' + (data.path || '') + ' -> ' + (data.modeStr || ''));
            var b = ensureBridge();
            if (b) b.list(currentPath);
        } else if (action === 'download') {
            if (status === 'ok') {
                toast('下载完成: ' + (data.local || data.remote || ''));
            } else if (status === 'cancel') {
                toast('已取消下载');
            }
        } else if (action === 'download_dir') {
            if (status === 'ok') {
                toast('目录下载完成（' + (data.count || 0) + ' 个文件）: ' + (data.local || ''));
            } else if (status === 'cancel') {
                toast('已取消下载');
            }
        } else if (action === 'upload') {
            if (status === 'ok') {
                toast('上传完成: ' + (data.remote || ''));
                var b1 = ensureBridge();
                if (b1) b1.list(currentPath);
            } else if (status === 'cancel') {
                toast('已取消上传');
            }
        } else if (action === 'upload_dir') {
            if (status === 'ok') {
                toast('目录上传完成（' + (data.count || 0) + ' 个文件）: ' + (data.remote || ''));
                var b2 = ensureBridge();
                if (b2) b2.list(currentPath);
            } else if (status === 'cancel') {
                toast('已取消上传');
            }
        }
    }

    // ---- 选中态管理（单击高亮，不触发动作） ----
    function setSelected(row) {
        if (!$tree) return;
        var prev = $tree.querySelector('.fm-item.fm-selected');
        if (prev) prev.classList.remove('fm-selected');
        if (row) row.classList.add('fm-selected');
    }

    // ---- 目录树渲染 ----
    function renderTree(path, items) {
        currentPath = path;
        syncPathInput();
        if ($refreshBtn) $refreshBtn.classList.remove('fm-spin');
        if (!$tree) return;
        $tree.innerHTML = '';
        $tree.classList.remove('fm-flashing');
        // 渲染完成后淡入，给用户"刷新成功"的明确反馈
        $tree.classList.add('fm-fadein');
        setTimeout(function () { if ($tree) $tree.classList.remove('fm-fadein'); }, 300);

        // 第一项：返回上一级（始终显示）
        var upRow = document.createElement('div');
        upRow.className = 'fm-item fm-up';
        upRow.innerHTML = '<span class="fm-item-icon">↩</span><span class="fm-item-name">返回上一级</span>';
        upRow.addEventListener('click', function () {
            setSelected(upRow);
        });
        upRow.addEventListener('dblclick', function (e) {
            e.stopPropagation();
            var parent = path.replace(/\/$/, '');
            var idx = parent.lastIndexOf('/');
            var p = idx > 0 ? parent.substring(0, idx) : '/';
            currentPath = p;
            refresh();
        });
        $tree.appendChild(upRow);

        items.forEach(function (it) {
            var row = document.createElement('div');
            row.className = 'fm-item' + (it.isDir ? ' fm-dir' : ' fm-file');
            var icon = document.createElement('span');
            icon.className = 'fm-item-icon';
            icon.textContent = it.isDir ? '📁' : '📄';
            var name = document.createElement('span');
            name.className = 'fm-item-name';
            name.textContent = it.name + (it.isDir ? '/' : '');

            row.appendChild(icon);
            row.appendChild(name);

            // 选中态：单击高亮（文件夹不立即进入，改为双击打开）
            row.addEventListener('click', function () {
                setSelected(row);
            });
            // 双击：文件夹进入目录，文件打开查看/编辑
            row.addEventListener('dblclick', function (e) {
                e.stopPropagation();
                var b = ensureBridge();
                if (it.isDir) {
                    currentPath = it.path;
                    if (b) b.list(it.path);
                } else {
                    openEditor(it.path);
                }
            });
            // 右键菜单：下载/打开、重命名、删除
            row.addEventListener('contextmenu', function (e) {
                e.preventDefault();
                e.stopPropagation();
                showContextMenu(e.clientX, e.clientY, it, row, name);
            });

            $tree.appendChild(row);
        });
    }

    // ---- 文件右键菜单 ----
    function showContextMenu(x, y, it, row, nameEl) {
        hideContextMenu();
        var menu = document.createElement('div');
        menu.id = 'fmCtxMenu';
        menu.className = 'fm-ctx-menu';
        var itemsDef = [];
        if (it.isDir) {
            itemsDef.push({ label: '下载', icon: '⬇', act: function () { downloadDirFile(it.path); } });
        } else {
            itemsDef.push({ label: '查看/编辑', icon: '📝', act: function () { openEditor(it.path); } });
            itemsDef.push({ label: '下载', icon: '⬇', act: function () { downloadFile(it.path); } });
        }
        itemsDef.push({ sep: true });
        itemsDef.push({ label: '复制路径', icon: '📋', act: function () { copyPath(it.path); } });
        itemsDef.push({ label: '属性', icon: 'ℹ', act: function () { showProperties(it); } });
        itemsDef.push({ label: '修改权限', icon: '🔐', act: function () { changePerms(it); } });
        itemsDef.push({ sep: true });
        itemsDef.push({ label: '重命名', icon: '✎', act: function () { startInlineRename(row, it, nameEl); } });
        itemsDef.push({ label: '删除', icon: '🗑', danger: true, act: function () { remove(it.path); } });

        itemsDef.forEach(function (d) {
            if (d.sep) {
                var sep = document.createElement('div');
                sep.className = 'fm-ctx-sep';
                menu.appendChild(sep);
                return;
            }
            var mi = document.createElement('div');
            mi.className = 'fm-ctx-item' + (d.danger ? ' fm-ctx-danger' : '');
            mi.innerHTML = '<span class="fm-ctx-icon">' + d.icon + '</span><span>' + d.label + '</span>';
            mi.addEventListener('click', function () {
                hideContextMenu();
                d.act();
            });
            menu.appendChild(mi);
        });

        document.body.appendChild(menu);
        // 定位：避免超出视口
        var mw = menu.offsetWidth, mh = menu.offsetHeight;
        var px = x, py = y;
        if (px + mw > window.innerWidth) px = window.innerWidth - mw - 4;
        if (py + mh > window.innerHeight) py = window.innerHeight - mh - 4;
        menu.style.left = px + 'px';
        menu.style.top = py + 'px';

        // 点击别处 / 滚动时关闭
        setTimeout(function () {
            document.addEventListener('click', hideContextMenu, { once: true });
            document.addEventListener('contextmenu', hideContextMenu, { once: true });
        }, 0);
    }

    function hideContextMenu() {
        var m = el('fmCtxMenu');
        if (m) m.parentNode.removeChild(m);
    }

    // ---- 文本编辑器弹窗（查看/修改） ----
    function openEditor(path) {
        var b = ensureBridge();
        if (!b) { toast('文件管理器未就绪', true); return; }
        if (!b.read) { toast('后端不支持文件读取', true); return; }
        pendingEditPath = path;
        b.read(path);
    }

    function openEditorModal(path, content) {
        pendingEditPath = path;
        closeEditor();
        var overlay = document.createElement('div');
        overlay.id = 'fmEditorOverlay';
        overlay.className = 'fm-editor-overlay';

        var box = document.createElement('div');
        box.className = 'fm-editor-box';

        var title = document.createElement('div');
        title.className = 'fm-prompt-title fm-editor-drag';
        title.textContent = '编辑文件';
        var sub = document.createElement('div');
        sub.className = 'fm-prompt-label fm-editor-drag';
        sub.textContent = path;
        sub.style.marginBottom = '10px';

        // 拖拽移动窗口（标题与路径区域作为手柄）
        title.addEventListener('mousedown', startDrag);
        sub.addEventListener('mousedown', startDrag);
        function startDrag(e) {
            e.preventDefault();
            var startX = e.clientX, startY = e.clientY;
            var rect = box.getBoundingClientRect();
            var origLeft = rect.left, origTop = rect.top;
            box.style.left = origLeft + 'px';
            box.style.top = origTop + 'px';
            box.classList.add('dragging');
            function onMove(ev) {
                var nx = origLeft + (ev.clientX - startX);
                var ny = origTop + (ev.clientY - startY);
                // 限制在视口内（留出边距）
                var maxX = window.innerWidth - 40;
                var maxY = window.innerHeight - 40;
                if (nx < 0) nx = 0;
                if (ny < 0) ny = 0;
                if (nx > maxX) nx = maxX;
                if (ny > maxY) ny = maxY;
                box.style.left = nx + 'px';
                box.style.top = ny + 'px';
            }
            function onUp() {
                box.classList.remove('dragging');
                document.removeEventListener('mousemove', onMove);
                document.removeEventListener('mouseup', onUp);
            }
            document.addEventListener('mousemove', onMove);
            document.addEventListener('mouseup', onUp);
        }

        var ta = document.createElement('textarea');
        ta.id = 'fmEditorTextarea';
        ta.className = 'fm-editor-textarea';
        ta.value = content;
        ta.spellcheck = false;

        var actions = document.createElement('div');
        actions.className = 'fm-prompt-actions';

        var saveBtn = document.createElement('button');
        saveBtn.className = 'sm-tool-btn fm-prompt-ok';
        saveBtn.textContent = '保存';
        saveBtn.addEventListener('click', function () {
            var b = ensureBridge();
            if (!b) { toast('文件管理器未就绪', true); return; }
            if (!b.write) { toast('后端不支持文件写入', true); return; }
            // 远端是 Linux 设备，统一用 LF 行尾；清理 Windows 的 CRLF/CR，
            // 避免把 \r 写回 Linux 导致脚本/Python 出现 ^M 异常
            var content = ta.value.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
            b.write(path, content);
            closeEditor();
        });

        var cancelBtn = document.createElement('button');
        cancelBtn.className = 'sm-tool-btn';
        cancelBtn.textContent = '取消';
        cancelBtn.addEventListener('click', closeEditor);

        actions.appendChild(cancelBtn);
        actions.appendChild(saveBtn);

        box.appendChild(title);
        box.appendChild(sub);
        box.appendChild(ta);
        box.appendChild(actions);
        overlay.appendChild(box);
        document.body.appendChild(overlay);

        // 把初始视口单位尺寸固化为 px（否则被原生 resize:both 拖拽后，
        // 窗口缩放不再跟随）。之后由 JS 按比例跟随窗口缩放。
        var _editorWinW = window.innerWidth;
        var _editorWinH = window.innerHeight;
        requestAnimationFrame(function () {
            var r = box.getBoundingClientRect();
            box.style.width = r.width + 'px';
            box.style.height = r.height + 'px';
        });
        function onEditorWinResize() {
            var sx = window.innerWidth / _editorWinW;
            var sy = window.innerHeight / _editorWinH;
            _editorWinW = window.innerWidth;
            _editorWinH = window.innerHeight;
            var r = box.getBoundingClientRect();
            var minW = 420, minH = 300;
            var maxW = window.innerWidth * 0.95, maxH = window.innerHeight * 0.95;
            var nw = Math.min(maxW, Math.max(minW, r.width * sx));
            var nh = Math.min(maxH, Math.max(minH, r.height * sy));
            box.style.width = nw + 'px';
            box.style.height = nh + 'px';
        }
        _editorWinResizeHandler = onEditorWinResize;
        window.addEventListener('resize', onEditorWinResize);

        // 点击遮罩关闭
        overlay.addEventListener('mousedown', function (e) {
            if (e.target === overlay) closeEditor();
        });
        // Esc 关闭
        function onEsc(e) {
            if (e.key === 'Escape') { closeEditor(); document.removeEventListener('keydown', onEsc); }
        }
        document.addEventListener('keydown', onEsc);
    }

    function closeEditor() {
        var o = el('fmEditorOverlay');
        if (o && o.parentNode) o.parentNode.removeChild(o);
        // 移除编辑器窗口缩放监听（每次只存在一个编辑器实例）
        if (_editorWinResizeHandler) {
            window.removeEventListener('resize', _editorWinResizeHandler);
            _editorWinResizeHandler = null;
        }
        pendingEditPath = null;
    }

    // ---- 文件树空白处右键菜单 ----
    function showTreeMenu(x, y) {
        hideContextMenu();
        var menu = document.createElement('div');
        menu.id = 'fmCtxMenu';
        menu.className = 'fm-ctx-menu';
        var defs = [
            { label: '返回上一级', icon: '↩', act: function () {
                var parent = parentDirOf(currentPath.replace(/\/$/, ''));
                currentPath = parent;
                syncPathInput();
                refresh();
            } },
            { label: '新建文件夹', icon: '📁', act: function () { newDir(); } },
            { label: '新建文件', icon: '📄', act: function () { newFile(); } },
            { label: '刷新', icon: '⟳', act: function () { refresh(); } },
            { label: '上传文件', icon: '⬆', act: function () {
                var b = ensureBridge();
                if (!b) { toast('文件管理器未就绪', true); return; }
                if (b.upload) b.upload(currentPath);
                else toast('上传功能未就绪（后端缺少 fm_upload）', true);
            } },
            { label: '上传文件夹', icon: '📂', act: function () {
                var b = ensureBridge();
                if (!b) { toast('文件管理器未就绪', true); return; }
                if (b.uploadDir) b.uploadDir(currentPath);
                else toast('文件夹上传功能未就绪（后端缺少 fm_upload_dir）', true);
            } }
        ];
        defs.forEach(function (d) {
            var mi = document.createElement('div');
            mi.className = 'fm-ctx-item';
            mi.innerHTML = '<span class="fm-ctx-icon">' + d.icon + '</span><span>' + d.label + '</span>';
            mi.addEventListener('click', function () {
                hideContextMenu();
                d.act();
            });
            menu.appendChild(mi);
        });
        document.body.appendChild(menu);
        var mw = menu.offsetWidth, mh = menu.offsetHeight;
        var px = x, py = y;
        if (px + mw > window.innerWidth) px = window.innerWidth - mw - 4;
        if (py + mh > window.innerHeight) py = window.innerHeight - mh - 4;
        menu.style.left = px + 'px';
        menu.style.top = py + 'px';
        setTimeout(function () {
            document.addEventListener('click', hideContextMenu, { once: true });
            document.addEventListener('contextmenu', hideContextMenu, { once: true });
        }, 0);
    }

    // ---- 用本地软件打开文件 ----
    // 把远端内容下载到本地（浏览器/系统下载），提示用本地程序打开。
    function openLocal(path, content) {
        var name = path.substring(path.lastIndexOf('/') + 1);
        var blob = new Blob([content], { type: 'application/octet-stream' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        toast('已下载到本地，请用本地软件打开: ' + name);
    }

    function downloadFile(path) {
        var b = ensureBridge();
        if (!b) { toast('文件管理器未就绪', true); return; }
        // 通过后端弹「另存为」对话框选择本地路径，并以二进制方式下载（支持任意文件类型）
        if (b.download) {
            b.download(path);
        } else {
            toast('下载功能未就绪（后端缺少 fm_download）', true);
        }
    }

    function downloadDirFile(path) {
        var b = ensureBridge();
        if (!b) { toast('文件管理器未就绪', true); return; }
        // 通过后端弹「选择目录」对话框，递归下载整个目录并保持结构
        if (b.downloadDir) {
            b.downloadDir(path);
        } else {
            toast('目录下载功能未就绪（后端缺少 fm_download_dir）', true);
        }
    }

    // ---- 工具栏操作 ----
    function refresh() {
        // 视觉反馈：刷新按钮转圈 + 文件树闪烁一下
        if ($refreshBtn) $refreshBtn.classList.add('fm-spin');
        if ($tree) {
            $tree.classList.add('fm-flashing');
            // 不立即清空，避免连接慢时列表"消失"；仅做闪烁动画
            setTimeout(function () {
                if ($tree) $tree.classList.remove('fm-flashing');
            }, 450);
        }
        var b = ensureBridge();
        if (b) b.list(currentPath);
        else {
            console.warn('[fm] fmBridge 尚未就绪');
            if ($refreshBtn) $refreshBtn.classList.remove('fm-spin');
        }
    }

    function newDir() {
        askText({
            title: "Новая папка",
            label: '位于：' + currentPath,
            placeholder: "Пожалуйста, введите имя папки",
            value: '',
            onOk: function (name) {
                name = (name || '').trim();
                if (!name) return;
                var b = ensureBridge();
                if (b) b.mkdir(currentPath, name);
            }
        });
    }

    function newFile() {
        askText({
            title: "Новый файл",
            label: '位于：' + currentPath,
            placeholder: "Введите имя файла",
            value: '',
            onOk: function (name) {
                name = (name || '').trim();
                if (!name) return;
                var b = ensureBridge();
                if (b) b.write(currentPath.replace(/\/$/, '') + '/' + name, '');
            }
        });
    }

    // ---- 就地重命名：把文件名替换为可编辑输入框 ----
    function startInlineRename(row, it, nameEl) {
        if (!row || !nameEl) return;
        if (row.querySelector('.fm-rename-input')) return; // 已在编辑

        var input = document.createElement('input');
        input.type = 'text';
        input.className = 'fm-rename-input';
        input.value = it.name; // 预填原名（不含尾部 /）
        nameEl.style.display = 'none';
        row.appendChild(input);
        input.focus();
        input.select();

        var done = false;
        function commit() {
            if (done) return;
            done = true;
            var np = input.value.trim();
            // 还原显示
            if (input.parentNode) input.parentNode.removeChild(input);
            nameEl.style.display = '';
            if (np && np !== it.name) {
                // 用户输入含 / 视为完整路径，否则按当前父目录拼接
                var newPath = np.indexOf('/') >= 0 ? np : (parentDirOf(it.path) + np);
                var b = ensureBridge();
                if (b) b.rename(it.path, newPath);
            }
        }
        function cancel() {
            if (done) return;
            done = true;
            if (input.parentNode) input.parentNode.removeChild(input);
            nameEl.style.display = '';
        }

        input.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') { e.preventDefault(); commit(); }
            else if (e.key === 'Escape') { e.preventDefault(); cancel(); }
        });
        input.addEventListener('blur', commit);
        // 阻止点击输入框时触发行的 click（进入目录等）
        input.addEventListener('click', function (e) { e.stopPropagation(); });
        input.addEventListener('contextmenu', function (e) { e.stopPropagation(); });
    }

    function parentDirOf(path) {
        var p = path.replace(/\/$/, '');
        var idx = p.lastIndexOf('/');
        var parent = idx > 0 ? p.substring(0, idx + 1) : '/';
        return parent;
    }

    // ---- 自定义文本输入框（替代被 QWebEngine 禁用的 prompt） ----
    function askText(opts) {
        opts = opts || {};
        var overlay = el('fmPromptOverlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'fmPromptOverlay';
            overlay.className = 'fm-prompt-overlay';
            document.body.appendChild(overlay);
        }
        overlay.innerHTML =
            '<div class="fm-prompt-box">' +
                '<div class="fm-prompt-title">' + (opts.title || '请输入') + '</div>' +
                (opts.label ? '<div class="fm-prompt-label">' + opts.label + '</div>' : '') +
                '<input type="text" class="fm-prompt-input" />' +
                '<div class="fm-prompt-actions">' +
                    '<button class="sm-tool-btn fm-prompt-cancel">取消</button>' +
                    '<button class="sm-tool-btn fm-prompt-ok">确定</button>' +
                '</div>' +
            '</div>';

        var input = overlay.querySelector('.fm-prompt-input');
        input.value = opts.value || '';
        input.placeholder = opts.placeholder || '';

        function close() {
            overlay.style.display = 'none';
            overlay.innerHTML = '';
        }
        function ok() {
            close();
            if (opts.onOk) opts.onOk(input.value);
        }

        overlay.querySelector('.fm-prompt-ok').addEventListener('click', ok);
        overlay.querySelector('.fm-prompt-cancel').addEventListener('click', close);
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) close();
        });
        input.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') { e.preventDefault(); ok(); }
            else if (e.key === 'Escape') { e.preventDefault(); close(); }
        });

        overlay.style.display = 'flex';
        setTimeout(function () { input.focus(); input.select(); }, 0);
    }

    function remove(path) {
        if (!confirm('确认删除：' + path + ' ？此操作不可恢复。')) return;
        var b = ensureBridge();
        if (b) b.del(path);
    }

    // ---- 复制路径到剪贴板 ----
    function copyPath(path) {
        function done() { toast('已复制路径: ' + path); }
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(path).then(done, function () {
                    fallbackCopy(path); done();
                });
            } else {
                fallbackCopy(path); done();
            }
        } catch (e) {
            fallbackCopy(path); done();
        }
    }
    function fallbackCopy(text) {
        try {
            var ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
        } catch (e) { /* 忽略 */ }
    }

    // ---- 查看属性：请求后端 stat 并弹窗展示 ----
    function showProperties(it) {
        var b = ensureBridge();
        if (!b) { toast('文件管理器未就绪', true); return; }
        b.fm_stat(it.path);
    }
    function showPropsModal(d) {
        var overlay = el('fmPromptOverlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'fmPromptOverlay';
            overlay.className = 'fm-prompt-overlay';
            document.body.appendChild(overlay);
        }
        var sizeStr = (typeof d.size === 'number') ? formatSize(d.size) : '-';
        var rows = [
            { k: '路径', v: d.path },
            { k: '类型', v: (d.isDir ? '目录' : '文件') },
            { k: '大小', v: sizeStr },
            { k: '修改时间', v: (d.mtimeStr || '-') },
            { k: '权限', v: (d.modeStr || '-') + ' (' + (typeof d.mode === 'number' ? oct(d.mode) : '-') + ')' },
            { k: 'UID/GID', v: (d.uid === '' ? '-' : d.uid) + ' / ' + (d.gid === '' ? '-' : d.gid) }
        ];
        var rowsHtml = rows.map(function (r) {
            return '<div class="fm-props-row">' +
                '<span class="fm-props-key">' + esc(r.k) + '</span>' +
                '<span class="fm-props-val">' + esc(r.v) + '</span>' +
                '</div>';
        }).join('');
        overlay.innerHTML =
            '<div class="fm-prompt-box fm-props-box">' +
                '<div class="fm-prompt-title">属性 — ' + (d.isDir ? '目录' : '文件') + '</div>' +
                rowsHtml +
                '<div class="fm-prompt-actions"><button class="fm-prompt-ok">关闭</button></div>' +
            '</div>';
        overlay.querySelector('.fm-prompt-ok').addEventListener('click', function () {
            overlay.style.display = 'none';
            overlay.innerHTML = '';
        });
        // 仅在点击遮罩背景（而非弹窗内容）时关闭，避免选择文本时误关闭
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) { overlay.style.display = 'none'; overlay.innerHTML = ''; }
        });
        overlay.style.display = 'flex';
    }

    // ---- 修改权限 ----
    function changePerms(it) {
        var b = ensureBridge();
        if (!b) { toast('文件管理器未就绪', true); return; }
        // 先取当前权限作为默认值
        b.fm_stat(it.path);
        pendingChmodPath = it.path;
    }
    var pendingChmodPath = null;
    // 当 stat 返回后（属性弹窗同时触发），这里根据 pendingChmodPath 改为弹出权限勾选
    function promptChmod(path, currentMode) {
        var overlay = el('fmPromptOverlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'fmPromptOverlay';
            overlay.className = 'fm-prompt-overlay';
            document.body.appendChild(overlay);
        }
        // 解析当前八进制权限为 3 组 0~7
        var m = String(currentMode || '').match(/^0o?([0-7]{1,4})$/);
        var digits = m ? m[1] : '755';
        // 补齐到 3 位（忽略前导特殊位，仅取后三位）
        if (digits.length > 3) digits = digits.slice(-3);
        while (digits.length < 3) digits = '0' + digits;

        var roles = [
            { key: 'u', label: '所有者' },
            { key: 'g', label: '组' },
            { key: 'o', label: '其他' }
        ];
        var perms = [
            { bit: 4, label: '读' },
            { bit: 2, label: '写' },
            { bit: 1, label: '执行' }
        ];
        function digitFor(idx) { return parseInt(digits.charAt(idx) || '0', 8); }

        overlay.innerHTML =
            '<div class="fm-prompt-box fm-chmod-box">' +
                '<div class="fm-prompt-title">修改权限</div>' +
                '<div class="fm-chmod-path">' + esc(path) + '</div>' +
                '<div class="fm-chmod-grid">' +
                    '<div class="fm-chmod-corner"></div>' +
                    perms.map(function (p) { return '<div class="fm-chmod-hcell">' + p.label + '</div>'; }).join('') +
                    '<div class="fm-chmod-hcell fm-chmod-hnum">值</div>' +
                    roles.map(function (role, idx) {
                        var d = digitFor(idx);
                        var cells = perms.map(function (p) {
                            var checked = (d & p.bit) ? 'checked' : '';
                            return '<label class="fm-chmod-cell">' +
                                '<input type="checkbox" data-role="' + idx + '" data-bit="' + p.bit + '" ' + checked + '/>' +
                                '<span class="fm-chmod-box2"></span></label>';
                        }).join('');
                        return '<div class="fm-chmod-role">' + role.label + '</div>' + cells +
                            '<div class="fm-chmod-dnum" data-dnum="' + idx + '">' + d + '</div>';
                    }).join('') +
                '</div>' +
                '<div class="fm-chmod-summary">八进制权限：<span class="fm-chmod-oct">000</span></div>' +
                '<div class="fm-prompt-actions">' +
                    '<button class="sm-tool-btn fm-chmod-cancel">取消</button>' +
                    '<button class="sm-tool-btn fm-prompt-ok">确定</button>' +
                '</div>' +
            '</div>';

        function computeOct() {
            var s = '';
            for (var i = 0; i < 3; i++) {
                var dnum = 0;
                overlay.querySelectorAll('input[data-role="' + i + '"]').forEach(function (cb) {
                    if (cb.checked) dnum += parseInt(cb.getAttribute('data-bit'), 10);
                });
                s += dnum;
                var dn = overlay.querySelector('.fm-chmod-dnum[data-dnum="' + i + '"]');
                if (dn) dn.textContent = dnum;
            }
            var octEl = overlay.querySelector('.fm-chmod-oct');
            if (octEl) octEl.textContent = s;
            return s;
        }

        overlay.querySelectorAll('input[type="checkbox"]').forEach(function (cb) {
            cb.addEventListener('change', computeOct);
        });
        computeOct();

        function close() {
            overlay.style.display = 'none';
            overlay.innerHTML = '';
        }
        function ok() {
            var val = computeOct();
            close();
            var b = ensureBridge();
            if (b) b.fm_chmod(path, val);
        }
        overlay.querySelector('.fm-chmod-cancel').addEventListener('click', close);
        overlay.querySelector('.fm-prompt-ok').addEventListener('click', ok);
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) close();
        });
        overlay.style.display = 'flex';
    }

    // ---- 工具函数 ----
    function formatSize(n) {
        if (n < 1024) return n + ' B';
        if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
        if (n < 1024 * 1024 * 1024) return (n / 1024 / 1024).toFixed(1) + ' MB';
        return (n / 1024 / 1024 / 1024).toFixed(1) + ' GB';
    }
    function oct(n) { return '0' + n.toString(8); }
    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    // ---- 上传进度条（固定浮层，文件管理面板折叠时同样可见）----
    var progressBox = null, progressFill = null, progressLabel = null;

    function ensureProgressBox() {
        if (progressBox && document.body.contains(progressBox)) return progressBox;
        progressBox = document.createElement('div');
        progressBox.className = 'fm-progress';
        progressLabel = document.createElement('div');
        progressLabel.className = 'fm-progress-label';
        var track = document.createElement('div');
        track.className = 'fm-progress-track';
        progressFill = document.createElement('div');
        progressFill.className = 'fm-progress-fill';
        track.appendChild(progressFill);
        progressBox.appendChild(progressLabel);
        progressBox.appendChild(track);
        document.body.appendChild(progressBox);
        return progressBox;
    }

    function showProgress(percent, text) {
        ensureProgressBox();
        var p = parseInt(percent, 10);
        if (isNaN(p)) p = 0;
        p = Math.max(0, Math.min(100, p));
        progressFill.style.width = p + '%';
        progressLabel.textContent = text || ('上传中 ' + p + '%');
        progressBox.style.display = 'block';
    }

    function hideProgress() {
        if (progressBox) progressBox.style.display = 'none';
    }

    // ---- 轻提示 ----
    var toastTimer = null;
    function toast(msg, isErr) {
        var t = el('fmToast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'fmToast';
            t.className = 'fm-toast';
            document.body.appendChild(t);
        }
        t.textContent = msg;
        t.className = 'fm-toast' + (isErr ? ' fm-toast-err' : '');
        t.style.display = 'block';
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { t.style.display = 'none'; }, 2200);
    }

    global.SshFileManager = {
        init: init,
        refresh: refresh,
        showProgress: showProgress,
        hideProgress: hideProgress
    };

})(window);
