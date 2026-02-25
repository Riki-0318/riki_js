const clock = document.getElementById("clock");

const formatDate = (date) => {
  return ("0" + date).slice(-2);
};

function updateTime() {
 const now = new Date();
// 年・月・日
  const year = now.getFullYear();
  let month = now.getMonth() + 1; 
  let day = now.getDate();
// 時・分・秒
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // 2桁表示
  // month = month < 10 ? "0" + month : month;
  // day = day < 10 ? "0" + day : day;
  // hours = hours < 10 ? "0" + hours : hours;
  // minutes = minutes < 10 ? "0" + minutes : minutes;
  // seconds = seconds < 10 ? "0" + seconds : seconds;
  month = formatDate(month);
  day = formatDate(day);
  hours = formatDate(hours);
  minutes = formatDate(minutes);
  seconds = formatDate(seconds);

  // 日付と時間を配列にする
//   const dateArray = [year, month, day];
//   const timeArray = [hours, minutes, seconds];
//   const dateString = dateArray.join("-");
//   const timeString = timeArray.join(":");
//   const result = dateString + " " + timeString;
    // const result =
    // year + "-" + month + "-" + day + " " +
    // hours + ":" + minutes + ":" + seconds;
    const result = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    clock.innerHTML = result;
}
setInterval(updateTime, 1000);

updateTime();


// 誕生日カウントダウン
function birthdayCountdown() {

  const today = new Date(new Date().toDateString());

  const birthMonth = 2;
  const birthDay = 26;

  let birthday = new Date(today.getFullYear(), birthMonth - 1, birthDay);

  if (today > birthday) {
    birthday = new Date(today.getFullYear() + 1, birthMonth - 1, birthDay);
  }

  const diff = birthday - today;
  const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));
  console.log(daysLeft);
  const birthdayText = document.getElementById("birthday");

  // 誕生日当日にメッセージを表示(追加機能)
  if (daysLeft === 0) {
    birthdayText.innerHTML = "Happy Birthday !!";
  } else {
    birthdayText.innerHTML = "誕生日まであと " + daysLeft + " 日";
  }
}

birthdayCountdown();

