$(function () {

  // フォームのサブミット
  $("#jsFormSubmitBtn").on('click', function () {
    $("#frmMain").submit();
    return false;
  });
  $("#jsFormSubmitBtn1").on('click', function () {
    $("#frmMain").submit();
    return false;
  });
  $("#jsFormSubmitBtn2").on('click', function () {
    $("#frmMain").submit();
    return false;
  });

  $("#frmMain").validationEngine('attach', {
    promptPosition: "topRight",
    showArrowOnRadioAndCheckbox: true,
    focusFirstField: false,
    autoPositionUpdate: true
  });
  $("#frmMain").validationEngine('attach2');

});