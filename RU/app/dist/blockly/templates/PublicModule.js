/*
 * Auto-extracted from PublicModule.html by tools/extract_public_module_js.js
 * 各模板内联脚本按文档顺序拼接，由 moduleLoad() 在模板注入 slot 后统一加载一次。
 * 与页面全局函数（getArgs/nextTodo/appdataSet/syncLoginState/showToast 等）存在耦合，
 * 须确保 board-common.js / util.js 先于本文件加载。
 */

/* ---- inline script block #1 ---- */
// 忘记密码点击事件
      $(".forgetPassword").click(function() {
        var op = "https://haohaodada.com/new/userpwdchang_hdblock.php";
        if (window.system_opener && window.system_opener.open) {
          window.system_opener.open(op);
        } else {
          window.open(op, '_blank');
        }
      });

      // 账号信息回填（appdata 优先，兼容旧版 localStorage 数据）
      function fillAccountInfoFromAppdata() {
          if (!window.appdataFn) return false
          var savedUsername = appdataGet("username") || localStorage.getItem("username") || ""
          var savedPsd = appdataGet("logPsd") || localStorage.getItem("logPsd") || ""
          if (savedUsername) {
              $(".sign-in-username").val(savedUsername)
          }
          if (savedPsd) {
              $(".sign-in-psd").val(savedPsd)
              $("#savePsd").prop("checked", true)
          }
          return true
      }
      if (!fillAccountInfoFromAppdata()) {
          // appdata 桥接（QWebChannel）异步初始化，就绪后自动回填
          window.addEventListener("pyqtReady", function() {
              fillAccountInfoFromAppdata()
          })
      }

      
    // 登录
    $('#signIn').on('click', function() {
        // console.log(sessionStorage.getItem("orginLogState"));
        // console.log($('.sign-in-psd').val());
        // console.log($('.sign-in-username').val() + ' --- ' + $('.sign-in-psd').val())
        if ($('.sign-in-username').val() === '' && $('.sign-in-psd').val() === '') {
            alert("Введите логин и пароль");
            return
        };

        // 桥接对象未就绪（页面仍在初始化 / QWebChannel 握手未完成）时，不要发起登录，
        // 避免后续 getArgs 直接抛异常导致「登录中」永久卡死
        if (!window.env_Path || typeof window.env_Path.authenticate !== "function") {
            showToast("Идёт подготовка страницы. Повторите попытку позже.");
            return;
        }

        // 点击即显示全屏「登录中…」遮罩，覆盖弹窗内请求与后续认证全过程
        setLoginLoading(true);
        // 登录中状态
        $("#signIn").html("登录中...").attr("disabled", "disabled");

        //登录获取用户名 密码
        var log = {};
        log.userName = $('.sign-in-username').val();
        log.userPsw = $('.sign-in-psd').val();
        log.cpuid = localStorage.getItem('cpuid')
        log.softType = "twenQt"
        log = JSON.stringify(log);

        $.ajax({
            url: 'https://haohaodada.com/new/school/user_login.php',
            type: 'post',
            data: {
                "log": log
            },
            dataType: 'json',
            complete: function() {
                // 登录成功或失败后恢复按钮状态
                $("#signIn").html("登录").removeAttr("disabled");
            },
            success: function(data) {
                // console.log(JSON.stringify(data));
                if (data.success == 1) {
                  $('#myModalLog').modal('hide');
                  sessionStorage.setItem('username', data.logUser)
                  sessionStorage.setItem('isReal', data.isreal)
                  localStorage.setItem('username', data.logUser)
                  appdataSet("username", data.logUser)
                  sessionStorage.setItem('sessionid', data.sessionid)
                  sessionStorage.setItem('permission', data.permission)
                  sessionStorage.setItem('isoptimization', data.isoptimization)
                  sessionStorage.setItem('permission_ai', data.permission_ai)
                  getArgs()
                  nextTodo()
                  syncLoginState()
                  // ipc.send("logTodo", sessionStorage.getItem("orginLogState"))
                  // open_OSProgram("device/zhangkong/doc/wulink_python.pdf")
                  $("#command-personPage span").html(sessionStorage.getItem("username"))
                  var sPsd = document.getElementsByName("savePsd")[0].checked;
                  if (sPsd) {
                      localStorage.setItem("logPsd", $('.sign-in-psd').val())
                      appdataSet("logPsd", $('.sign-in-psd').val())
                  } else {
                      localStorage.setItem("logPsd", "")
                      appdataSet("logPsd", "")
                  }
                  if (sessionStorage.permission && sessionStorage.permission > 1) {
                      $("#command-classManage").css("display", "block")
                      $("#correctWorksBtn").css("display", "inline-block")
                  } else {
                      $("#command-classManage").css("display", "none")
                      $("#correctWorksBtn").css("display", "none")
                  }
                  if(sessionStorage.isoptimization && sessionStorage.isoptimization == 1){
                    $("#command-open-sdk").css("display","block")
                    $("#command-save-sdk").css("display","block")
                  }else{
                    $("#command-open-sdk").css("display","none")
                    $("#command-save-sdk").css("display","none")
                  }
                  $("#command-logIn").css("display", "none")
                  $("#command-logOut").css("display", "block")
                  logAccountCheck()
                  showToast("Вход выполнен", 2000)
                } else {
                    // 登录失败：清除「登录中」加载动画，避免永久卡住
                    setLoginLoading(false);
                    alert("Неверный логин или пароль")
                    // $('.sign-in-username').val('');
                    $('.sign-in-psd').val('');
                }
            },
            error: function(data) {
                showToast("Проверьте подключение к сети.");
                setLoginLoading(false);
            }
        });

    });
    $(document).on('keydown', '#myModalLog', function (e) {
        var key = e.which;
        if (key == 13) {
          e.preventDefault();
          $('#signIn').click()
        }
      })
    /* 手机号登录 */
    $(document).on('click', '.telLogin', () => {
      $("#myModalLog").modal("hide")
      $(".telLogBox").css("display", "block")
      $("#telLog").modal("show")
    })
    $("#registBtn").click(function(){
      window.system_opener.open("https://haohaodada.com/new/user_register_hdblock.php");
    })

/* ---- inline script block #2 ---- */
/*-------------------------------------------*/
      var InterValObj; //timer变量，控制时间
      var count = 120; //间隔函数，1秒执行
      var curCount; //当前剩余秒数
      var code = ""; //验证码
      var codeLength = 6; //验证码长度
      function sendMessage(dotype) {
        curCount = count;
        var phone = $("#phone").val(); //手机号码
        if (phone != "") {
          //产生验证码
          $.ajax({
            type: "POST", //用POST方式传输
            dataType: "json", //数据格式:JSON
            url: 'https://haohaodada.com/new/haodaBlockUpdate/haodablock_action.php', //目标地址
            data: {
              action: "phonerealsms",
              phone: phone,
              sessionid: sessionStorage.getItem("sessionid")
            },
            //error: function (XMLHttpRequest, textStatus, errorThrown) { },
            success: function (res) {
              switch (res.success) {
                case 1:
                  showToast(res.msg)
                  break;
                case 2:
                  showToast(res.msg)
                  break;
                case 3:
                  for (var i = 0; i < codeLength; i++) {
                    code += parseInt(Math.random() * 9).toString();
                  }
                  //设置button效果，开始计时
                  $("#btnSendCode").attr("disabled", "true");
                  $("#btnSendCode").val("请在" + curCount + "秒内输入验证码");
                  $("#btncode").attr("disabled", "true");
                  $("#btncode").val("请在" + curCount + "秒内输入验证码");
                  InterValObj = window.setInterval(SetRemainTime, 1000); //启动计时器，1秒执行一次
                  break;
              }

            }
          });



        } else {
          alert("Введите номер телефона");
        }
      }
      //timer处理函数
      function SetRemainTime() {
        if (curCount == 0) {
          window.clearInterval(InterValObj); //停止计时器
          $("#btnSendCode").removeAttr("disabled"); //启用按钮
          $("#btnSendCode").val("重新发送验证码");
          $("#btncode").removeAttr("disabled"); //启用按钮
          $("#btncode").val("重新发送验证码");
          //code = ""; //清除验证码。如果不清除，过时间后，输入收到的验证码依然有效
        } else {
          curCount--;
          $("#btnSendCode").val("请在" + curCount + "秒内输入验证码");
          $("#btncode").val("请在" + curCount + "秒内输入验证码");
        }

      }

      function unreal() {
        $("#unreal-dialog").css("display", "block");
        showMask();
      }

      function unrealcancel() {
        $("#unreal-dialog").css("display", "none");
        hideMask();
      }
      $(".checkPhoneBtn").click(() => {
        $.ajax({
          type: "POST", //用POST方式传输
          dataType: "json", //数据格式:JSON
          // processData: false,
          // contentType: false,
          url: 'https://haohaodada.com/new/haodaBlockUpdate/haodablock_action.php', //目标地址
          data: {
            action: "phonereal",
            phone: $("#phone").val(),
            checkCode: $("#checkCode").val(),
            sessionid: sessionStorage.getItem("sessionid")
          },
          //error: function (XMLHttpRequest, textStatus, errorThrown) { },
          success: function (res) {
            showToast(res.msg)
            if (res.success == 3) {
              $("#checkPhone").modal("hide")
              sessionStorage.setItem("isReal", 1)
              getArgs()
              nextTodo()
            }
          }
        });
      })
      // 绑定获取验证码按钮点击事件
      $("#btnSendCode").click(function() {
        sendMessage('bd');
      });
      $(document).on('keydown', '#checkPhone', function (e) {
        var key = e.which;
        if (key == 13) {
          e.preventDefault();
          $('.checkPhoneBtn').click()
        }
      })

/* ---- inline script block #3 ---- */
$(document).on("show.bs.modal", ".workContentnModal", function () {
        // draggable 属性规定元素是否可拖动
        $(this).draggable({
          handle: ".modal-header", // 只能点击头部拖动
          cursor: 'move' //光标呈现为指示链接的指针（一只手）,
        });
        $(this).css("overflow", "hidden"); // 防止出现滚动条，出现的话，你会把滚动条一起拖着走的
      })
      $("#exitSubWorks").click(function () {
        sessionStorage.subworkstate = ''
        sessionStorage.$id = ''
        sessionStorage.classid = ''
        sessionStorage.boardtype = ''
        sessionStorage.schoolid = ''
        sessionStorage.worktype = ''
        sessionStorage.workid = ''
        sessionStorage.subworktitle = ''
        $(".rbm_4").css("display", "none")
        $(".share span").html("云保存")
        $('#workContent').modal('hide');
        $("#command-new").click()
      })

/* ---- inline script block #4 ---- */
$(document).on("show.bs.modal", ".workContentnModal2", function () {
        // draggable 属性规定元素是否可拖动
        $(this).draggable({
          handle: ".modal-header", // 只能点击头部拖动
          cursor: 'move' //光标呈现为指示链接的指针（一只手）,
        });
        $(this).css("overflow", "hidden"); // 防止出现滚动条，出现的话，你会把滚动条一起拖着走的
      })
      $("#exitCorrectWorks").click(function () {
        sessionStorage.correctId = ""
        sessionStorage.correctBoard = ""
        $(".rbm_6").css("display", "none")
        $('#workContent2').modal('hide');
      })
      $("#backCorrectWorks").click(function () {
        $('#workContent2').modal('hide');
        $("#command-subWork").click()
        setTimeout(() => {
          $("#correctWorksBtn").click()
        }, 100);
      })

/* ---- inline script block #5 ---- */
/* 意见反馈 */
        var imgsFile = []

        function showImg(obj) {
          var files = obj.files
          imgsFile.push(files)
          // document.getElementById("imgContainer").innerHTML = getImgsByUrl(files)
          getImgsByFileReader(document.getElementById("imgContainer"), files)
        }

        // 使用window.URL.createObjectURL(file)读取file实例并显示图片
        function getImgsByUrl(files) {
          var elements = ''
          for (var i = 0; i < files.length; i++) {
            var url = window.URL.createObjectURL(files[i])
            elements += "<img src='" + url +
              "' style='width: 40px; height: 40px; vertical-align: middle; margin-right: 5px;' />"
          }
          return elements
        }

        // 使用FileReader读取file实例并显示图片
        function getImgsByFileReader(el, files) {
          for (var i = 0; i < files.length; i++) {
            let img = document.createElement('img')
            img.setAttribute('style', 'width: 40px; height: 40px; vertical-align: middle; margin-right: 5px;')
            el.appendChild(img)
            var reader = new FileReader()
            reader.onload = function (e) {
              img.src = e.target.result
            }
            reader.readAsDataURL(files[i])
          }
        }
        var optTime = 0
        $('#opitionForm').on("click", "#opinion-btn", function () {
          if(optTime) return showToast("Отзыв уже отправлен. Повторная отправка не требуется.")
          var text = $('#opinion-text-phone').val();
          var reg_phone = /^1\d{10}$/;
          var reg_email =
            /[\w!#$%&'*+/=?^_`{|}~-]+(?:\.[\w!#$%&'*+/=?^_`{|}~-]+)*@(?:[\w](?:[\w-]*[\w])?\.)+[\w](?:[\w-]*[\w])?/;

          if (!$.trim($('#opinion-text-title').val())) {
            showToast("Введите заголовок");
            return;
          }
          if (!$.trim($('#opinion-text-textarea').val())) {
            showToast("Введите текст сообщения");
            return;
          }
          if (!$('#opinion-text-phone').val()) {
            showToast("Укажите контактные данные");
            return;
          }

          if (reg_email.test(text) === false) {
            showToast("Укажите действующий адрес электронной почты");
            return;
          }
          optTime = 1;
          var optT = setTimeout(() => {
            clearTimeout(optT)
            optTime = 0
          }, 10000);
          var formdata = new FormData()
          formdata.append("action", "opinion")
          formdata.append("title", $('#opinion-text-title').val())
          formdata.append("content", $('#opinion-text-textarea').val())
          formdata.append("contact", $('#opinion-text-phone').val())
          formdata.append("softType", "twen")
          formdata.append("boardType", localStorage.lastPage)
          formdata.append("sessionid", sessionStorage.getItem("sessionid"))
          formdata.append("userName", sessionStorage.getItem('username'))
          let img_num = 0
          for(var j=0;j<imgsFile.length;j++){
            for (var i = 0; i < imgsFile[j].length; i++) {
              formdata.append(img_num, imgsFile[j][i])
              img_num ++
            }
          }
          $.ajax({
            url: 'https://haohaodada.com/new/haodaBlockUpdate/haodablock_action.php',
            type: 'post',
            dataType: "json",
            processData: false, // jQuery不要去处理发送的数据
            contentType: false, // jQuery不要去设置Content-Type请求头
            data: formdata,
            // data: {
            //   "action": "opinion",
            //   "title": $('#opinion-text-title').val(),
            //   "content": $('#opinion-text-textarea').val(),
            //   "contact": $('#opinion-text-phone').val(),
            //   "softType": "twen",
            //   "imgs": imgsFile,
            //   "sessionid": sessionStorage.getItem("sessionid"),
            //   "userName": sessionStorage.getItem('username'),
            // },
            success: function (data) {
              // data = JSON.parse(data);
              if (data.success == 3) {
                showToast("Спасибо за отзыв. Мы рассмотрим его в ближайшее время.");
                $("#opitionForm .close").click()
                $('#opinion-text-title').val("")
                $('#opinion-text-textarea').val("")
                $("#imgContainer").html("")
                document.getElementById('upload-input').value = '';
                imgsFile = []
              } else {
                showToast(data.msg);
              }
            },
            error: function (err) {
              console.log(err);
            }
          })
        })

        $(document).on('keydown', '#opitionForm', function (e) {
          var key = e.which;
          if (key == 13) {
            e.preventDefault();
            $('#opinion-btn').click()
          }
        })

/* ---- inline script block #6 ---- */
var board_list = ["c51", 'stc12', "stc15", "stc8", "stc16", "twen32", "tw32f003","Air001","custom_51", "twen_asr", "asr_pro", "asr_mcu","asreasy", "ch32v103", "ch32v003", "ch32v208", "ch57x","AISeeKer","python","ESP32C3"]
    var labelHtml = ""
    board_list.forEach(el => {
      labelHtml += `<label for="${el}">
      <input type="checkbox" value="${el}" name="twboard"> <i>${el.toUpperCase()}</i>
    </label>`
    })
    try {
      $("#choose_board").html(labelHtml)
    } catch(e) {
      console.warn('[boardList] 注入失败，使用原生API:', e)
      var el = document.getElementById('choose_board')
      if (el) el.innerHTML = labelHtml
    }

/* ---- inline script block #7 ---- */
(function() {
  try {
  var icon = document.getElementById('aiAssistantIcon');
  if (!icon) return;
  var modal = document.getElementById('aiAssistantModal');
  var aiWindow = document.getElementById('aiAssistantWindow');
  var header = document.getElementById('aiAssistantHeader');
  var isDragging = false;
  var dragOffsetX, dragOffsetY;


  icon.addEventListener('click', function(e) {
      // 长按/拖动结束后不执行任何后续操作，只有单击（含双击的第一下）才继续往下走
      if (iconSuppressClick) return;
      sessionStorage.aiAssistantClick = "clicked"
      if (!sessionStorage.sessionid) return $("#myModalLog").modal("show"),sessionStorage.orginLogState = "aiEditor"
      if (sessionStorage.permission_ai == "0" && sessionStorage.agent_user_info_init != "init") return alert("Обратитесь к администратору для подключения этой функции.")
      if (sessionStorage.isReal == "0" && sessionStorage.agent_user_info_init != "init") return alert("Сначала подтвердите личность"),$("body #checkPhone").modal('show'),$("body #checkPhone .modal-dialog").css('display', 'block')
      if(sessionStorage.agent_user_info_init != "init") return showToast("Подготовка модели…"),sessionStorage.orginLogState = "waitModelReady"
      e.stopPropagation();
      if (!isDragging) {
          e.stopPropagation();
          if (modal.style.display != 'block') {
              setTimeout(() => {
                $("#command-blockly1").click();
              }, 200);
              modal.style.display = 'block';
          }
      }
      EDITOR.ACE.focus();
      EDITOR.ACE.clearSelection();
  });

  // 标题栏按钮「−」隐藏窗口：只把窗口藏起来，当前会话（聊天记录）完整保留，
  // 再次点击悬浮 AI 图标即可接着聊。
  // （结束会话的「×」按钮已移除；下方 requestCloseAiAssistant /
  //  endSessionAndClose 保留但无调用入口，供后续恢复按钮时直接使用。）
  function closeAiAssistant() {
      modal.style.display = 'none';
  }
  window.closeAiAssistant = closeAiAssistant;

  /** 「×」入口：先让用户确认（避免误点丢掉整段会话），确认后才真正结束并关闭 */
  function requestCloseAiAssistant() {
      var message = '关闭会结束本次会话并清空当前对话，下次打开为全新对话。确定关闭吗？';
      try {
          // 优先用全局确认弹框（Qt 原生窗口，与保存/删除确认一致）；
          // 该函数依赖 custom_select_window 桥接，未就绪时会直接 resolve('close') 而不弹窗
          if (typeof showConfirmDialog === 'function' && window.custom_select_window) {
              showConfirmDialog(message).then(function(result) {
                  if (result === 'btn1') endSessionAndClose();   // btn1 = 确定
              });
              return;
          }
      } catch (err) {
          console.warn('[aiAssistant] showConfirmDialog 不可用，回退原生 confirm', err);
      }
      if (window.confirm(message)) endSessionAndClose();
  }
  window.requestCloseAiAssistant = requestCloseAiAssistant;

  /** 结束会话并关闭：通知 iframe 清空对话（含后端历史），然后隐藏窗口 */
  function endSessionAndClose() {
      var frame = document.getElementById('aiAssistantFrame');
      if (frame && frame.contentWindow) {
          frame.contentWindow.postMessage({ type: 'aiAssistantSessionEnd' }, '*');
      } else if (window.chat_bridge && window.chat_bridge.newChat) {
          // iframe 尚未就绪时的兜底：至少把后端会话历史清掉
          try { window.chat_bridge.newChat(); } catch (err) {}
      }
      closeAiAssistant();
  }

  header.addEventListener('mousedown', function(e) {
      // 点击头部按钮（隐藏）时不触发拖拽
      if (e.target.closest('button')) return;
      isDragging = true;
      
      var rect = aiWindow.getBoundingClientRect();
      aiWindow.style.left = rect.left + 'px';
      aiWindow.style.top = rect.top + 'px';
      aiWindow.style.right = 'auto';
      aiWindow.style.bottom = 'auto';
      aiWindow.style.margin = '0';
      aiWindow.style.transform = 'none';

      dragOffsetX = e.clientX - rect.left;
      dragOffsetY = e.clientY - rect.top;
      
      document.body.style.userSelect = 'none';
      document.body.style.webkitUserSelect = 'none';
      
      var iframes = document.querySelectorAll('iframe');
      iframes.forEach(function(iframe) {
          iframe.style.pointerEvents = 'none';
      });
      
      e.preventDefault();
  });

  // 禁用标题栏右键菜单
  header.addEventListener('contextmenu', function(e) {
      e.preventDefault();
  });

  document.addEventListener('mousemove', function(e) {
      if (isDragging) {
          var winWidth = aiWindow.offsetWidth;
          var winHeight = aiWindow.offsetHeight;
          var screenWidth = window.innerWidth;
          var screenHeight = window.innerHeight;

          var newLeft = e.clientX - dragOffsetX;
          var newTop = e.clientY - dragOffsetY;

          var maxLeft = Math.max(0, screenWidth - winWidth);
          var maxTop = Math.max(0, screenHeight - winHeight);

          if (newLeft < 0) newLeft = 0;
          if (newTop < 0) newTop = 0;
          if (newLeft > maxLeft) newLeft = maxLeft;
          if (newTop > maxTop) newTop = maxTop;

          aiWindow.style.left = newLeft + 'px';
          aiWindow.style.top = newTop + 'px';
      }
  });

  document.addEventListener('mouseup', function() {
      if (isDragging) {
          isDragging = false;
          
          document.body.style.userSelect = '';
          document.body.style.webkitUserSelect = '';
          
          var iframes = document.querySelectorAll('iframe');
          iframes.forEach(function(iframe) {
              iframe.style.pointerEvents = '';
          });
      }
  });

  // ============ 图标拖拽逻辑同步优化 ============
  // 交互约定：单击/双击 → 打开 AI 助手；拖动或长按 → 只移动图标，不执行任何后续操作。
  // 因此按下时先不进入拖动，只有位移超过阈值才算拖动；按住超过长按时长也视为拖动意图。
  var ICON_DRAG_THRESHOLD = 4;      // 位移阈值（px）：手抖不算拖动
  var ICON_LONG_PRESS_MS = 500;     // 长按判定时长（ms）
  var iconDragging = false;         // 是否已进入拖动
  var iconPressing = false;         // 是否处于按下状态
  var iconSuppressClick = false;    // 本次交互是否屏蔽 click（拖动/长按）
  var iconOffsetX, iconOffsetY, iconPressStartX, iconPressStartY;
  var iconLongPressTimer = null;

  icon.addEventListener('mousedown', function(e) {
      if (e.button !== 0) return;   // 只响应左键

      iconPressing = true;
      iconDragging = false;
      iconSuppressClick = false;

      iconPressStartX = e.clientX;
      iconPressStartY = e.clientY;

      var iconRect = icon.getBoundingClientRect();
      iconOffsetX = e.clientX - iconRect.left;
      iconOffsetY = e.clientY - iconRect.top;

      // 按住不动超过长按时长：视为拖动，松开后不再触发点击
      iconLongPressTimer = setTimeout(function() {
          iconLongPressTimer = null;
          if (iconPressing) iconSuppressClick = true;
      }, ICON_LONG_PRESS_MS);

      e.stopPropagation();
      e.preventDefault();
  });

  document.addEventListener('mousemove', function(e) {
      if (!iconPressing) return;

      if (!iconDragging) {
          var moveX = e.clientX - iconPressStartX;
          var moveY = e.clientY - iconPressStartY;
          if (moveX * moveX + moveY * moveY < ICON_DRAG_THRESHOLD * ICON_DRAG_THRESHOLD) return;
          // 真正开始拖动：本次交互不再触发点击
          iconDragging = true;
          iconSuppressClick = true;

          if (iconLongPressTimer) {
              clearTimeout(iconLongPressTimer);
              iconLongPressTimer = null;
          }

          // 用 right/bottom 替代 left/top
          var iconRect = icon.getBoundingClientRect();
          var screenWidth = window.innerWidth;
          var screenHeight = window.innerHeight;
          icon.style.right = (screenWidth - iconRect.right) + 'px';
          icon.style.bottom = (screenHeight - iconRect.bottom) + 'px';
          icon.style.left = 'auto';
          icon.style.top = 'auto';

          // 防止拖拽图标时选中文字或进入iframe失效
          document.body.style.userSelect = 'none';
          document.body.style.webkitUserSelect = 'none';
          var iframes = document.querySelectorAll('iframe');
          iframes.forEach(function(iframe) {
              iframe.style.pointerEvents = 'none';
          });
      }

      var iconWidth = icon.offsetWidth;
      var iconHeight = icon.offsetHeight;
      var screenWidth = window.innerWidth;
      var screenHeight = window.innerHeight;

      // 先算出鼠标对应的 left/top，再转换为 right/bottom
      var newLeft = e.clientX - iconOffsetX;
      var newTop = e.clientY - iconOffsetY;

      var newRight = screenWidth - newLeft - iconWidth;
      var newBottom = screenHeight - newTop - iconHeight;

      // 边界限制：right 范围 [0, screenWidth - iconWidth]，bottom 范围 [0, screenHeight - iconHeight]
      if (newRight < 0) newRight = 0;
      if (newBottom < 0) newBottom = 0;
      if (newRight > screenWidth - iconWidth) newRight = screenWidth - iconWidth;
      if (newBottom > screenHeight - iconHeight) newBottom = screenHeight - iconHeight;

      icon.style.right = newRight + 'px';
      icon.style.bottom = newBottom + 'px';
  });

  document.addEventListener('mouseup', function() {
      if (!iconPressing) return;

      iconPressing = false;
      iconDragging = false;

      if (iconLongPressTimer) {
          clearTimeout(iconLongPressTimer);
          iconLongPressTimer = null;
      }

      document.body.style.userSelect = '';
      document.body.style.webkitUserSelect = '';
      var iframes = document.querySelectorAll('iframe');
      iframes.forEach(function(iframe) {
          iframe.style.pointerEvents = '';
      });

      // click 事件在 mouseup 之后同步派发，等本轮事件处理结束再复位标记
      setTimeout(function() {
          iconSuppressClick = false;
      }, 0);
  });

  // ============ 窗口缩放（四角手柄） ============
  var resizeHandles = document.querySelectorAll('.ai-assistant-resize');
  var isResizing = false;
  var resizeDir = 'se';
  var resizeStartX, resizeStartY, startLeft, startTop, startWidth, startHeight;
  var RESIZE_MIN_W = 700, RESIZE_MIN_H = 500;
  // 最小尺寸随视口自适应：小屏上禁止把窗口缩到比屏幕还大导致无法显示/调不回来
  function getMinResizeW() { return Math.min(RESIZE_MIN_W, Math.max(240, window.innerWidth - 20)); }
  function getMinResizeH() { return Math.min(RESIZE_MIN_H, Math.max(200, window.innerHeight - 20)); }

  resizeHandles.forEach(function(handle) {
      handle.addEventListener('mousedown', function(e) {
          isResizing = true;
          resizeDir = handle.getAttribute('data-dir') || 'se';

          // 转换为 left/top 定位，确保四个角都能正确计算
          var rect = aiWindow.getBoundingClientRect();
          aiWindow.style.left = rect.left + 'px';
          aiWindow.style.top = rect.top + 'px';
          aiWindow.style.right = 'auto';
          aiWindow.style.bottom = 'auto';
          aiWindow.style.margin = '0';
          aiWindow.style.transform = 'none';
          // 解除默认 max-width 限制，允许放大超过初始最大值
          aiWindow.style.maxWidth = 'none';

          resizeStartX = e.clientX;
          resizeStartY = e.clientY;
          startLeft = rect.left;
          startTop = rect.top;
          startWidth = rect.width;
          startHeight = rect.height;

          document.body.style.userSelect = 'none';
          document.body.style.webkitUserSelect = 'none';

          // 拖拽缩放时禁用 iframe 指针事件，避免抢走鼠标
          var iframes = document.querySelectorAll('iframe');
          iframes.forEach(function(iframe) {
              iframe.style.pointerEvents = 'none';
          });

          e.stopPropagation();
          e.preventDefault();
      });
  });

  document.addEventListener('mousemove', function(e) {
      if (isResizing) {
          var dx = e.clientX - resizeStartX;
          var dy = e.clientY - resizeStartY;
          var dir = resizeDir;
          var newWidth = startWidth;
          var newHeight = startHeight;
          var newLeft = startLeft;
          var newTop = startTop;

          if (dir.indexOf('e') !== -1) newWidth = startWidth + dx;   // 右边缘
          if (dir.indexOf('s') !== -1) newHeight = startHeight + dy;  // 下边缘
          if (dir.indexOf('w') !== -1) {                             // 左边缘
              newWidth = startWidth - dx;
              newLeft = startLeft + dx;
          }
          if (dir.indexOf('n') !== -1) {                             // 上边缘
              newHeight = startHeight - dy;
              newTop = startTop + dy;
          }

          // 最小尺寸约束（拖左/上边缘时同步修正 left/top，保持对边不动）
          var MIN_W = getMinResizeW(), MIN_H = getMinResizeH();
          if (newWidth < MIN_W) {
              if (dir.indexOf('w') !== -1) newLeft = startLeft + (startWidth - MIN_W);
              newWidth = MIN_W;
          }
          if (newHeight < MIN_H) {
              if (dir.indexOf('n') !== -1) newTop = startTop + (startHeight - MIN_H);
              newHeight = MIN_H;
          }

          // 不超过可视区域：左/上越界时回收尺寸，右/下越界时裁掉
          if (newLeft < 0) {
              if (dir.indexOf('w') !== -1) newWidth += newLeft;
              newLeft = 0;
          }
          if (newTop < 0) {
              if (dir.indexOf('n') !== -1) newHeight += newTop;
              newTop = 0;
          }
          if (newLeft + newWidth > window.innerWidth) newWidth = window.innerWidth - newLeft;
          if (newTop + newHeight > window.innerHeight) newHeight = window.innerHeight - newTop;

          aiWindow.style.width = newWidth + 'px';
          aiWindow.style.height = newHeight + 'px';
          aiWindow.style.left = newLeft + 'px';
          aiWindow.style.top = newTop + 'px';
      }
  });

  document.addEventListener('mouseup', function() {
      if (isResizing) {
          isResizing = false;

          document.body.style.userSelect = '';
          document.body.style.webkitUserSelect = '';

          var iframes = document.querySelectorAll('iframe');
          iframes.forEach(function(iframe) {
              iframe.style.pointerEvents = '';
          });
      }
  });

// ============ 监听 aiAssistantModal 窗口打开 ============
  // 使用 MutationObserver 监听 modal 元素的 style.display 属性变化
  var modalObserver = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
          if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
              var target = mutation.target;
              var currentDisplay = target.style.display;
              var previousDisplay = mutation.oldValue ?
                  (mutation.oldValue.match(/display:\s*([^;]+);/) || [])[1] : '';

              // 当 display 从 none 变为 block 时，触发打开回调
              if (currentDisplay === 'block' && previousDisplay !== 'block') {
                  console.log('AI Assistant Modal opened');
                  // 触发自定义事件，供外部监听
                  var event = new CustomEvent('aiAssistantModalOpened', {
                      detail: {
                          modal: modal,
                          timestamp: new Date().toISOString()
                      }
                  });
                  document.dispatchEvent(event);

                  // 向 iframe 发送消息
                  var iframe = document.getElementById('aiAssistantFrame');
                  if (iframe && iframe.contentWindow) {
                      iframe.contentWindow.postMessage({
                          type: 'aiAssistantModalOpened',
                          timestamp: new Date().toISOString()
                      }, '*');
                  }
              }
              // 当 display 从 block 变为 none 时，触发关闭回调
              else if (currentDisplay === 'none' && previousDisplay === 'block') {
                  console.log('AI Assistant Modal closed');
                  // 触发自定义事件，供外部监听
                  var event = new CustomEvent('aiAssistantModalClosed', {
                      detail: {
                          modal: modal,
                          timestamp: new Date().toISOString()
                      }
                  });
                  document.dispatchEvent(event);

                  // 向 iframe 发送消息
                  var iframe = document.getElementById('aiAssistantFrame');
                  if (iframe && iframe.contentWindow) {
                      iframe.contentWindow.postMessage({
                          type: 'aiAssistantModalClosed',
                          timestamp: new Date().toISOString()
                      }, '*');
                  }
              }
          }
      });
  });

  // 配置观察器
  modalObserver.observe(modal, {
      attributes: true,
      attributeOldValue: true,
      attributeFilter: ['style']
  });

  // 提供全局方法供外部调用
  window.onAiAssistantModalOpened = function(callback) {
      document.addEventListener('aiAssistantModalOpened', function(e) {
          callback(e.detail);
      });
  };

  window.onAiAssistantModalClosed = function(callback) {
      document.addEventListener('aiAssistantModalClosed', function(e) {
          callback(e.detail);
      });
  };

} catch(e) { console.warn('[aiAssistant]', e); }

})();

/* ---- inline script block #8 ---- */


/* ---- inline script block #9 ---- */
/*-------------------------------------------*/
              var InterValObj; //timer变量，控制时间
              var count = 120; //间隔函数，1秒执行
              var curCount; //当前剩余秒数
              var code = ""; //验证码
              var codeLength = 6; //验证码长度
              function sendtelMessage(dotype) {
                // if(!navigator.onLine) return util.showToast("请检查网络环境是否良好？")
                $("#btnSendLogCode").attr("disabled", "true");
                curCount = count;
                var log_phone = $("#log_phone").val(); //手机号码
                if (log_phone != "") {
                  //产生验证码
                  $.ajax({
                    type: "POST", //用POST方式传输
                    dataType: "json", //数据格式:JSON
                    url: 'https://haohaodada.com/new/haodaBlockUpdate/haodablock_action.php', //目标地址
                    data: {
                      action: "phoneloginsms",
                      phone: log_phone
                    },
                    //error: function (XMLHttpRequest, textStatus, errorThrown) { },
                    success: function (res) {
                      switch (res.success) {
                        case 1:
                          showToast(res.msg)
                          $("#btnSendLogCode").removeAttr("disabled")
                          break;
                        case 2:
                          showToast(res.msg)
                          $("#btnSendLogCode").removeAttr("disabled")
                          break;
                        case 3:
                          for (var i = 0; i < codeLength; i++) {
                            code += parseInt(Math.random() * 9).toString();
                          }
                          //设置button效果，开始计时
                          // $("#btnSendLogCode").attr("disabled", "true");
                          $("#btnSendLogCode").val("请在" + curCount + "秒内输入验证码");
                          $("#checklogCode").focus()
                          InterValObj = window.setInterval(SetRemainTime_log, 1000); //启动计时器，1秒执行一次
                          break;
                      }

                    }
                  });



                } else {
                  alert("Введите номер телефона");
                }
              }
              //timer处理函数
              function SetRemainTime_log() {
                if (curCount == 0) {
                  window.clearInterval(InterValObj); //停止计时器
                  $("#btnSendLogCode").removeAttr("disabled"); //启用按钮
                  $("#btnSendLogCode").val("重新发送验证码");
                  //code = ""; //清除验证码。如果不清除，过时间后，输入收到的验证码依然有效    
                } else {
                  curCount--;
                  $("#btnSendLogCode").val("请在" + curCount + "秒内输入验证码");
                }
              }
              $(document).on('click', '.logTelBtn', () => {
                console.log("手机登录");
                
                // 登录中状态
                $(".logTelBtn").html("登录中...").attr("disabled", "disabled");
                $.ajax({
                  type: "POST", //用POST方式传输
                  dataType: "json", //数据格式:JSON
                  // processData: false,
                  // contentType: false,
                  url: 'https://haohaodada.com/new/school/user_login_phone_aiaction.php', //目标地址
                  data: {
                    phone: $("#log_phone").val(),
                    checkCode: $("#checklogCode").val(),
                    cpuid: localStorage.getItem('cpuid'),
                    softType: "twen"
                  },
                  complete: function () {
                    // 登录成功或失败后恢复按钮状态
                    $(".logTelBtn").html("登录").removeAttr("disabled")
                  },
                  error: function (xhr, status, err) {
                    alert('登录请求失败：' + status)
                    $("#checklogCode").val("")
                  },
                  success: function (data) {
                    // util.showToast(data.msg)
                    if (data.success == 3) {
                      $("#telLog").modal("hide")
                      sessionStorage.setItem('sessionid', data.sessionid)
                      sessionStorage.setItem('isReal', data.isreal)
                      sessionStorage.setItem('userid', data.logId)
                      sessionStorage.setItem('username', data.logUser)
                      sessionStorage.setItem('permission', data.permission)
                      sessionStorage.setItem('isoptimization', data.isoptimization)
                      localStorage.setItem('username', data.logUser)
                      localStorage.setItem('loginTel', $("#log_phone").val())
                      appdataSet("username", data.logUser)
                      appdataSet("loginTel", $("#log_phone").val())
                      $(".sign-in-psd").val(data.logPwd)
                      getArgs("phone")
                      nextTodo()
                      syncLoginState()
                      $("#command-personPage span").html(sessionStorage.getItem("username"))
                      if (sessionStorage.permission && sessionStorage.permission > 1) {
                        $("#command-classManage").css("display", "block")
                        $("#correctWorksBtn").css("display", "inline-block")
                      } else {
                        $("#command-classManage").css("display", "none")
                        $("#correctWorksBtn").css("display", "none")
                      }
                      if(sessionStorage.isoptimization && sessionStorage.isoptimization == 1){
                        $("#command-open-sdk").css("display","block")
                        $("#command-save-sdk").css("display","block")
                      }else{
                        $("#command-open-sdk").css("display","none")
                        $("#command-save-sdk").css("display","none")
                      }
                      $("#command-logIn").css("display", "none")
                      $("#command-logOut").css("display", "block")
                      $("#checklogCode").val("")
                      logAccountCheck()
                      showToast("Вход выполнен", 2000)
                    } else {
                      alert(data.msg)
                      $("#checklogCode").val("")
                    }
                  }
                });
              })
              $(document).on('keydown', '#telLog', function (e) {
                var key = e.which;
                if (key == 13) {
                  e.preventDefault();
                  $('.logTelBtn').click()
                }
              })
              $(document).on('click', '.jumpToAccountLoginBtn', () => {
                $("#telLog").modal("hide")
                $("#myModalLog").modal("show")
              })

              // 手机号回填（appdata 优先，兼容旧版 localStorage 数据）
              var savedTel = (window.appdataFn && appdataGet("loginTel")) || localStorage.getItem("loginTel") || ""
              if (savedTel) {
                $("#log_phone").val(savedTel)
              }
              $('#telLog').on('hidden.bs.modal', function (e) {
                setTimeout(() => {
                  if($("#myModalLog").css("display") == "none" && $("#telLog").css("display") == "none"){
                    sessionStorage.orginLogState = ""
                  }
                }, 3000);
              })
