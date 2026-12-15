// 页面加载先读取是否有cookies

$(function() {

    // 设置cookies
    // 接受cookies名称 值 保存时间
    function setCookie(cname, cvalue, exdays) {
        var d = new Date();
        d.setTime(d.getTime() + exdays * 3600000);
        var expires = "expires=" + d.toGMTString();
        document.cookie = cname + "=" + cvalue + "; " + expires + ";path=/";
    }

    //获取某个key的cookie
    function getCookie(key) {
        var arr1 = document.cookie.split(';');
        for (var i = 0; i < arr1.length; i++) {
            var arr2 = arr1[i].split('=');
            if (key.trim() === arr2[0].trim()) {
                return (arr2[1]);
            }
        }
        return "";
    }

    //从com登录则重新存cookie
    var sessionid = getCookie('sessionid');
    var loginfromnew = getCookie('loginfromnew') ? getCookie('loginfromnew') : '0';
    // console.log(sessionid);
    function getUsername() {
        console.log('987654321');

        $.ajax({
            url: '../new/index_action.php',
            type: 'post',
            data: {
                'action': 'index_username',
                'sessionid': sessionid
            },
            dataType: 'json',
            success: function(data) {
                console.log(data);
                console.log(data.headphoto);
                $('#UserImg').attr("src", data.headphoto); //设置用户图片

                if (data.username) {
                    $('#UserImg').attr("src", data.headphoto); //设置用户图片
                    // $('#UserName_').html(getCookie('username')); //页面加载用户名
                    $('#UserName_').html(data.username); //页面加载用户名
                    $('#log').attr('style', 'display:none;');
                    $('#userTimer').attr('style', 'display:block');
                } else {
                    $('#log').removeAttr('style', 'display:none;');
                    $('#log').attr('style', 'margin-right:0px;');
                }

                if (data.username) {
                    $('.header-lis-item').removeAttr('style');
                }
                var str = '';
                str += '<li class="User_Action-one"> <a href="./../new/school/user_show.php"> <span class="User_Actiondiv-userInfo"></span> 我的作品</a></li>';
                str += '<li class="User_Action-one"> <a href="./../new/school/userchang.php"> <span class="User_Actiondiv-userInfo"></span> 个人资料</a></li>';
                if ((data.permission - 0) > 1) {
                    str += '<li class="User_Action-two"> <a href="./../new/school/classAdmin_teacher_schoolAdmin_student.php"> <span class="User_Actiondiv-classInfo"></span> 班级管理</a></li>';
                    $('#User_Actiondiv').removeClass('normal_user_action')
                } else {
                    $('#User_Actiondiv').addClass('normal_user_action')
                }
                $('#User_Actiondiv-ul').html(str);
                // setCookie('username', data.username, 1)
                // document.cookie="username="+escape(data.username);
                // var name= unescape(document.cookie.split("username=")[1].split(";")[0]);
                // console.log(name);
                //是否从new登录,请求完成后不再请求
                setCookie('loginfromnew', '1', 1)
            }
        })
    }
    if (sessionid && (loginfromnew == '0')) {
        getUsername();
    }

    // readCookies();

    if (getCookie('username')) {
        $('.header-lis-item').removeAttr('style');
    }
    var str = '';
    str += '<li class="User_Action-one"> <a href="./../new/school/user_show.php"> <span class="User_Actiondiv-userInfo"></span> 我的作品</a></li>';
    str += '<li class="User_Action-one"> <a href="./../new/school/userchang.php"> <span class="User_Actiondiv-userInfo"></span> 个人资料</a></li>';
    if ((getCookie('permission') - 0) > 1) {
        str += '<li class="User_Action-two"> <a href="./../new/school/classAdmin_teacher_schoolAdmin_student.php"> <span class="User_Actiondiv-classInfo"></span> 班级管理</a></li>';
        $('#User_Actiondiv').removeClass('normal_user_action')
    } else {
        $('#User_Actiondiv').addClass('normal_user_action')
    }
    $('#User_Actiondiv-ul').html(str);

    // function getMsgNum() {
    //     var messageNum = "";
    //     $.ajax({
    //         url: 'school/message_handler.php',
    //         type: 'post',
    //         data: {
    //             "action": "COUNT_MESSAGE"
    //         },
    //         dataType: 'json',
    //         success: function (data) {
    //             messageNum = data.data;
    //             if (messageNum == 0) {
    //                 $('#show_some_action_msg').css('display:none');
    //             } else {
    //                 $('#show_some_action_msg').css('display:block');
    //                 $('#show_some_action_msg a span').html(messageNum);
    //             }

    //         },
    //         error: function (data) {
    //             console.log(data);
    //         }
    //     });
    // }
    // getMsgNum();
    //获取用户消息数量
    // setInterval(function () {
    //     getMsgNum();
    // }, 120000)

    // 当input标签失去焦点时，获取其类名和 input的值 并进行验证
    $('input').on('blur', function() {
        var str = $(this).attr('class');
        // console.log(str);
        var _this = $(this);

        var borderRed = '1px solid red';
        var borderGreen = '1px solid green';
        var reg = /^[1][0-9]{10}$/;

        if ($(this).val().length == '') {
            $(this).css('border', '1px solid #eee');
        }
        // 验证用户名长度
        if (str == 'register-name') {
            if ($('.register-name').val().length == 0) {
                $('.' + str).css('border', borderRed);
            } else if ($('.register-name').val().length >= 6) {
                $('.' + str).css('border', borderGreen);
            }
        }

        // 验证密码长度
        if (_this.attr('class') == 'register-psw-1') {
            if ($('.register-psw-1').val().length == 0) {
                $('.register-psw-1').css('border', '1px solid #eee');
            } else {
                if ($('.register-psw-1').val().length < 6) {
                    $('.' + str).css('border', borderRed);
                } else {
                    if ($('.register-psw-1').val().length >= 6 && $('.register-psw-1').val().length <= 16) {
                        $('.' + str).css('border', borderGreen);
                    }
                }
            }

        }
        // 判断注册 两次密码是否一致
        if (_this.attr('class') == 'register-psw-2') {
            var psw = $('.register-psw-1');
            if ($('.register-psw-2').val().length == 0) {
                $('.register-psw-2').css('border', '1px solid #eee');
            } else {
                if ($('.register-psw-2').val() != ' ' && $('.' + str).val() === psw.val() && $('.register-psw-2').val().length >= 6) {
                    $('.' + str).css('border', borderGreen);
                    $(psw).css('border', borderGreen);
                    $('#psw-err').html('');
                } else {
                    if ($('.register-psw-2').val().length < 6) {
                        $('#psw-err').html('密码长度过短');
                        $('.' + str).css('border', borderRed);

                    } else {
                        $('#psw-err').html('两次密码不一致');
                        $('.' + str).css('border', borderRed);
                        $(psw).css('border', borderRed);
                    }

                }
            }

        }

        // 判断手机号
        if (_this.attr('class') == 'register-phone') {

            if ($('.register-phone').val().length == 0) {
                $('.register-phone').css('border', '1px solid #eee');
                $('.phone-reg').html('')
            } else {
                if (!reg.test($('.' + str).val())) {
                    $('.' + str).css('border', borderRed);
                    $('.phone-reg').html('请输入正确的手机号').css('color', 'red').css('fontSize', '.7rem');
                    return
                } else {
                    $('.' + str).css('border', borderGreen);
                    $('.phone-reg').html('')
                }
            }

        }


    });

    function getUrlParam(paramname) {
        var reg = new RegExp("(^|&)" + paramname + "=([^&]*)(&|$)");
        var s = window.location.search.substr(1).match(reg);
        if (s != null) {
            return unescape(s[2]); // unescape() 函数可对通过 escape() 编码的字符串进行解码。
        }
        return null;
    }


    // 登录
    $('.signIn').on('click', function() {
        console.log(sessionStorage.getItem("orginLogState"));
        console.log($('.sign-in-psd').val());

        // console.log($('.sign-in-username').val() + ' --- ' + $('.sign-in-psd').val())
        if ($('.sign-in-username').val() === '' && $('.sign-in-psd').val() === '') {
            alert("Enter the login and password");
            return
        };

        //登录获取用户名 密码
        var log = {};
        log.userName = $('.sign-in-username').val();
        log.userPsw = $('.sign-in-psd').val();
        log.cpuid = localStorage.getItem('cpuid')
        log = JSON.stringify(log);
        // console.log(log);

        // 与后台对比数据

        $.ajax({
            url: 'https://haohaodada.com/new/school/user_login.php',
            type: 'post',
            data: {
                "log": log
            },
            dataType: 'json',
            success: function(data) {
                console.log(JSON.stringify(data));
                if (data.success == 1) {

                    // alert('登录成功');
                    // $('#myModalLog').hide();
                    $('#myModalLog').modal('hide');
                    // setCookie('username', data.logUser, 1)
                    sessionStorage.setItem('username', data.logUser)
                    sessionStorage.setItem('isReal', data.isreal)
                    localStorage.setItem('username', data.logUser)
                    sessionStorage.setItem('sessionid', data.sessionid)
                    ipc.send("logTodo", sessionStorage.getItem("orginLogState"))
                    $("#command-personPage span").html(sessionStorage.getItem("username"))
                    util.showToast("Entrance complete", 2000)
                        // $('#myModalWorkname').modal('show');
                        //是否从new登录
                        // setCookie('loginfromnew', '1', 1)
                        // console.log(window.location.search)
                        // var geturl = getUrlParam('url');
                        // if (geturl) {
                        //     location.href = geturl;
                        // } else {
                        //     location.reload();
                        // }
                        // var nextTodo ;
                        // if(sessionStorage.getItem(orginLogState) == "cloudSave"){
                        //     nextTodo = "cloudSave"
                        // }else if(sessionStorage.getItem(orginLogState) == "personPage"){
                        //     nextTodo = "personPage"
                        // }


                } else {
                    alert("Wrong login or password")
                    $('.sign-in-username').val('');
                    $('.sign-in-psd').val('');
                }
            },
            error: function(data) {
                util.showToast("Check the network connection.");
            }
        });

    });
    /*绑定键盘enter登陆事件*/
    // $(document).unbind('keydown')
    $(document).on('keydown', '#myModalLog', function(e) {
            var key = e.which;
            if (key == 13) {
                e.preventDefault();
                if ($('.sign-in-username').val() === '' && $('.sign-in-psd').val() === '') {
                    alert("Enter the login and password");
                    return
                };

                //登录获取用户名 密码
                var log = {};
                log.userName = $('.sign-in-username').val();
                log.userPsw = $('.sign-in-psd').val();
                log.cpuid = localStorage.getItem('cpuid')
                log = JSON.stringify(log);

                // 与后台对比数据
                // var geturl = getUrlParam('url');
                $.ajax({
                    url: 'https://haohaodada.com/new/school/user_login.php',
                    type: 'post',
                    data: {
                        "log": log
                    },
                    dataType: 'json',
                    success: function(data) {
                        if (data.success == 1) {
                            // setCookie('username', data.logUser, 1); //存储用户名
                            //是否从new登录
                            sessionStorage.setItem('username', data.logUser)
                            localStorage.setItem('username', data.logUser)
                            sessionStorage.setItem('sessionid', data.sessionid)
                            $("#command-personPage span").html(sessionStorage.getItem("username"))
                            ipc.send("logTodo", sessionStorage.getItem("orginLogState"))
                            util.showToast("Entrance complete", 2000)
                            $('#myModalLog').hide();
                            $('.modal-backdrop').css("display", "none");

                        } else {
                            alert("Wrong login or password")
                            $('.sign-in-username').val('');
                            $('.sign-in-psd').val('');
                        }
                    },
                    error: function(data) {
                        util.showToast("Check the network connection.");
                    }
                });
            }
        })
        /*************  注册提交验证开始**************/

    var patrnName = /^[a-zA-Z0-9\u4E00-\u9FA5]{1,15}$/;
    var patrnPwd = /^[a-zA-Z0-9_]{6,15}$/;
    var patrnTel = /^[1][0-9]{10}$/;

    //添加学生
    var new_student = {};
    var getValue = function() {
        new_student.name = $('.register-name').val();
        new_student.pass = $('.register-psw-1').val();
        new_student.pass2 = $('.register-psw-2').val();
        new_student.teleNum = $('.register-phone').val();
    }

    /*************  注册提交验证结束**************/

    // 注册
    $('.register').on('click', function() {
        if (!$.trim($('.register-name').val()) || !$.trim($('.register-psw-1').val())) {
            alert("Enter the user name and password");
            return;
        };

        // getValue();

        //昵称提交验证 (15个之内的字母、数字或汉字)
        if (!patrnName.test($.trim($('.register-name').val()))) {
            $('.register-name').focus();
            console.log("name不通过");
            alert("A pseudonym may contain up to 15 letter, numerals.")
            return;
        }


        //密码提交验证 （6~15个字母、数字或_）
        if (($('.register-psw-1').val().length < 5) || ($('.register-psw-1').val().length > 14) || !patrnPwd.test($('.register-psw-1').val())) {
            $('.register-psw-1').focus();
            alert("The password must contain from 6 to 15 symbolism. Letters are allowed, numerals _.")
            return;
        }
        //两次密码提交是否一致验证
        if ($('.register-psw-1').val() !== $('.register-psw-2').val()) {
            $('.register-psw-2').focus();
            alert("Passwords don’t match");
            return;
        }

        //手机号码提交验证 （标准手机号验证）
        // console.log(new_student.teleNum);

        if ($('.register-phone').val()) {
            if (!patrnTel.test($('.register-phone').val())) {
                $('.register-phone').focus();
                alert("Enter the phone number from 11 figure");
                return;
            }
        }


        // if ($('.register-name').val() == '' || $('.register-psw-1').val() == '' || $('.register-phone').val().length !== 11) {
        //     alert('请确保您输入的用户名、密码、手机号的长度或格式正确');
        //     return;
        // }

        var arr = {};
        arr.userName = $('.register-name').val();
        arr.psw = $('.register-psw-1').val();
        arr.phone = $('.register-phone').val();
        arr.yzm = $('#yzm').val();

        arr = JSON.stringify(arr);
        console.log($('.register-phone').val().length);

        $.ajax({
            url: '../new/user_reg.php',
            type: 'post',
            data: {
                "reg": arr
            },
            dataType: 'json',
            success: function(data) {
                console.log(data);
                if (data.success == 1) {
                    alert("Registration completed");
                    $('#myModal-log').hide();
                    readCookies(); //页面加载登陆状态
                    location.reload();

                } else if (data.msg === "用户名已存在！") {
                    alert("This user name is already taken")

                } else if (data.msg === '验证码不正确！') {
                    alert("Wrong verification code")
                }
            },
            error: function(data) {
                alert("Registration failed. Try again.");
            }
        })
    });


    $('#myModal').on('hide.bs.modal', function() {
        $('#myModal input').val('');
    })
    $('#myModal-log').on('hide.bs.modal', function() {
        $('#myModal-log input').val('');
    })
    $('#add_new_student').on('hide.bs.modal', function() {
        $('#add_new_student input').val('');
    })
    $('#myModal-log').on('show.bs.modal', function() {
        if ($('#myModal-log canvas').length > 0) {
            var regcode = new Canvas(document.querySelector('#regcode'), {
                fontSize: 20,
                lineNum: 2,
                dotNum: 10
            });
            regcode.draw((r) => {
                regcodeStr = r
            });
        }

    })

    /**********自动聚焦***********/

    var Input = $('ul li:first-child input');
    $('.modal').on('shown.bs.modal', function() {
        if (Input) {
            // console.log(Input)
            Input.focus();
            return;
        }
        /**********自动聚焦end***********/
    });

    // 悬浮窗
    //页面滚动 侧边栏跟随
    $(window).scroll(function() {
        $('.to-top').stop().animate({
            top: $(document).scrollTop() + 400
        }, 200);
        if ($(document).scrollTop() > 100) {
            $('.to-top').show();
        } else {
            $('.to-top').hide();
        }
    });
    //    点击返回顶部
    $('.btn-to-top').on('click', function() {
        $('html,body').stop().animate({
            scrollTop: 0
        }, 300);
    });




    // 执行页面用户状态
    function readCookies() {
        if (getCookie('username')) {
            $('#UserImg').attr("src", getCookie('headphoto').replace(/%2F/g, '/')); //设置用户图片
            // $('#UserName_').html(getCookie('username')); //页面加载用户名
            $('#UserName_').html(unescape(document.cookie.split("username=")[1].split(";")[0])); //页面加载用户名
            $('#log').attr('style', 'display:none;');
            $('#userTimer').attr('style', 'display:block');
        } else {
            //未登录则清除所有退出登录所存在cookie
            setCookie('permission', '', -1);
            setCookie('headphoto', '', -1);
            setCookie('userId', '', -1);
            setCookie('loginfromnew', '', -1);

            $('#log').removeAttr('style', 'display:none;');
            $('#log').attr('style', 'margin-right:0px;');
        }
    }

    //点击退出  销毁cookie
    $('#userCancellation').on('click', function() {
        setCookie('sessionid', '', -1); //存储用户id
        setCookie('username', '', -1); //存储用户名
        setCookie('permission', '', -1);
        setCookie('headphoto', '', -1);
        setCookie('userId', '', -1);
        setCookie('loginfromnew', '', -1);

        $('#log').attr('style', 'display:block;');
        $('#userTimer').attr('style', 'display:none;');
        window.location.href = window.location.href;

    });

});