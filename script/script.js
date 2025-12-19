const searchInput = document.querySelector(".search-input");
const overlay = document.getElementById("searchOverlay");
const closeBtn = document.getElementById("closeSearch");
const productList = document.getElementById("productList");
const popupSearch = document.getElementById("popupSearch");
const clearBtn = document.getElementById("clear");

const products = [
    { name: " Kırmızı Koalina Gömlek Yaka Pijama Takımı ", discount: "25%", oldPrice: "750₺", price: "499₺", img: "assets/images/kirmizi-koalina.jpg" },
    { name: " Lacivert Ekose Teddy Bear Pijama Takımı ", discount: "35%", oldPrice: "1250₺", price: "899₺", img: "assets/images/lacivert-ekose.jpg" },
    { name: " Zümrüt Melanj Festivity Gömlek Yaka Pijama Takımı ", discount: "45%", oldPrice: "1100₺", price: "699₺", img: "assets/images/zumrut-melanj.jpg" },
    { name: " Kırmızı Yeni Yıl Slip Külot ", discount: "45%", oldPrice: "1125₺", price: "799₺", img: "assets/images/kirmizi-yeni-yil-slip-kulot.jpg" },
    { name: " Siyah 3'lü Pamuklu Basic Yüksek Bel Slip Külot ", discount: "55%", oldPrice: "1000₺", price: "599₺", img: "assets/images/siyah-uclu-kulot.jpg" },
    { name: " Kırmızı Ekoseli Carter Erkek Pijama Takımı ", discount: "55%", oldPrice: "1000₺", price: "599₺", img: "assets/images/kirmizi-ekoseli-carter-erkek.jpg" },
    { name: " Kırmızı Yeni Yıl Slip Külot ", discount: "55%", oldPrice: "1000₺", price: "599₺", img: "assets/images/kirmizi-yeni-yil-slip-kulot.jpg" },
    { name: " Siyah Tul Soket Çorap  ", discount: "55%", oldPrice: "1000₺", price: "599₺", img: "assets/images/siyah-tul-corap.jpg" },
];

function renderProducts(list) {
    productList.innerHTML = "";
    list.forEach(p => {
        productList.innerHTML += `
        <a href="#" class="product-card">
            <img src="${p.img}" />
            <div class="detail">
                <h5>${p.name}</h5>
                <div class="info">
                    <span class="discount">-${p.discount}</span>
                    <div class="info-price">
                        <span class="old-price">${p.oldPrice}</span>
                        <span class="new-price">${p.price}</span>
                    </div>
                </div>
            </div>
        </a>
    `;
    });
}

renderProducts(products);

searchInput.addEventListener("click", () => {
    overlay.style.display = "flex";
    popupSearch.focus();
});

closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";
});

clearBtn.addEventListener("click", () => {
    popupSearch.value = "";
});

popupSearch.addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );
    renderProducts(filtered);
});
