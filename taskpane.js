(function () {
  var status = document.getElementById('officeStatus');
  var result = document.getElementById('result');
  var button = document.getElementById('testButton');

  if (button && result) {
    button.addEventListener('click', function () {
      result.textContent = '按钮可以点击。此测试没有读取或发送任何邮件。';
    });
  }

  if (typeof Office === 'undefined' || typeof Office.onReady !== 'function') {
    if (status) {
      status.textContent = '静态页面已加载，但 Office.js 没有加载成功。可能需要访问 Microsoft 的 Office.js 地址。';
    }
    return;
  }

  Office.onReady(function (info) {
    if (status) {
      status.textContent = 'Office.js 已就绪（宿主：' + (info.host || '未知') + '）。这只是静态测试加载项。';
    }
  });
})();
