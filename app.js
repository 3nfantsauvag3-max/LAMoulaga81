const productsDiv = document.getElementById("products");
const modal = document.getElementById("videoModal");
const videoPlayer = document.getElementById("videoPlayer");

const videos = {
    chocolat: [
        { name: "Chocolat Noir", url: "TON_LIEN_VIDEO_1" },
        { name: "Chocolat Lait", url: "TON_LIEN_VIDEO_2" },
        { name: "Chocolat Blanc", url: "TON_LIEN_VIDEO_3" }
    ],
    salade: [
        { name: "Salade César", url: "TON_LIEN_VIDEO_4" },
        { name: "Salade Grecque", url: "TON_LIEN_VIDEO_5" },
        { name: "Salade Fruit", url: "TON_LIEN_VIDEO_6" }
    ]
};

function openMenu(type) {
    productsDiv.innerHTML = "";

    videos[type].forEach(item => {
        const btn = document.createElement("button");
        btn.textContent = item.name;
        btn.onclick = () => openVideo(item.url);
        productsDiv.appendChild(btn);
    });
}

function openVideo(url) {
    videoPlayer.src = url;
    modal.style.display = "flex";
}

function closeVideo() {
    videoPlayer.pause();
    videoPlayer.src = "";
    modal.style.display = "none";
}
