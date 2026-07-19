let coins = Number(localStorage.getItem("coins")) || 100;

const coinText = document.getElementById("coins");
const checkinBtn = document.getElementById("checkin");
const rewardBtn = document.getElementById("reward");
const withdrawBtn = document.getElementById("withdraw");
const inviteBtn = document.getElementById("invite");

function updateCoins() {
  coinText.innerText = coins;
  localStorage.setItem("coins", coins);
}

checkinBtn.onclick = () => {
  coins += 50;
  updateCoins();
  alert("🎁 Daily Check-in +50 Coins");
};

rewardBtn.onclick = () => {
  coins += 20;
  updateCoins();
  alert("🪙 Reward +20 Coins");
};

withdrawBtn.onclick = () => {
  if (coins >= 1000) {
    alert("✅ Withdraw Request Sent");
  } else {
    alert("❌ Minimum 1000 Coins Required");
  }
};

inviteBtn.onclick = () => {
  coins += 100;
  updateCoins();
  alert("👥 Friend Invited +100 Coins");
};

updateCoins();
