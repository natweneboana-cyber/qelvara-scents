// QÉLVARA SCENTS - PRODUCT CATALOGUE & CART

const WHATSAPP_NUMBER = "233558767330";
const CURRENCY = "GH₵";

const products = [
    {
        id: 1,
        name: "Lattafa Asad",
        category: "Men",
        description: "A warm, spicy and woody fragrance.",
        price: 380,
        image: "https://www.opulensi.com/cdn/shop/files/AsadMain.jpg?v=1683748573&width=1445"
    },
    {
        id: 2,
        name: "Lattafa Fakhar Black",
        category: "Men",
        description: "A fresh, aromatic and sophisticated scent.",
        price: 380,
        image:  "https://mustafafragrances.com/cdn/shop/files/Resize_FL_Man_3.png?v=1753218762&width=2000"
    },
    {
        id: 3,
        name: "Lattafa Ameer Al Oudh Intense Oud",
        category: "Men",
        description: "A rich oud fragrance with warm woody notes.",
        price: 350,
        image: "https://www.myroyalmusk.com/cdn/shop/files/Untitleddesign_3_fef93a99-814e-4561-bacf-e45f14bfcc21.png?v=1729997058&width=1214"
    },
    {
        id: 4,
        name: "Lattafa Hayaati",
        category: "Men",
        description: "A fresh, fruity and aromatic fragrance.",
        price: 300,
        image: "https://www.swank.lk/cdn/shop/files/44_715f8d38-d5ab-42ca-834c-b11c50ad2515.webp?v=1730563893"
    },
    {
        id: 5,
        name: "Lattafa Qaed Al Fursan",
        category: "Men",
        description: "A bold fragrance with sweet pineapple notes.",
        price: 320,
        image: "https://shopnewwest.com/cdn/shop/files/Lattafa-Qaed-Al-Fursan.webp?v=1777258185&width=3840"
    },
    {
        id: 6,
        name: "Armaf Club de Nuit Intense Man",
        category: "Men",
        description: "A strong citrus and woody fragrance.",
        price: 650,
        image: "https://bizweb.dktcdn.net/100/482/555/products/z5539750733772-3cf433baff00bdb7a5aecdbc1a958a16.jpg?v=1718382688980"
    },
    {
        id: 7,
        name: "Rasasi Hawas",
        category: "Men",
        description: "A fresh aquatic fragrance with a bold character.",
        price: 550,
        image: "https://perfumeheaven.co.uk/cdn/shop/files/hawas-for-him-eau-de-parfum-100ml-rasasi-perfume_2002e36f-345f-42fb-b376-415cac616db3.jpg"
    },
    {
        id: 8,
        name: "Afnan 9PM",
        category: "Men",
        description: "A sweet, warm and memorable evening fragrance.",
        price: 550,
        image: "https://cdn.dooca.store/181275/products/frasco-afnan-9pm-100ml-edp-masculino-noturno-ambar-perfumes_640x640%2Bfill_ffffff.jpg?v=1771204807&webp=0"
    },
    {
        id: 9,
        name: "Lattafa Ramz Silver",
        category: "Men",
        description: "A sweet and fresh everyday fragrance.",
        price: 300,
        image: "https://www.perfumenetwork.in/cdn/shop/products/RamzSilver_2048x.png?v=1744706235"
    },
    {
        id: 10,
        name: "Armaf Tres Nuit",
        category: "Men",
        description: "A fresh green fragrance with elegant woody notes.",
        price: 450,
        image: "https://m.magazineluiza.com.br/a-static/420x420/perfume-armaf-tres-nuit-eau-de-parfum-100ml-masculino/nocnocestadosunidos/buybox-cpb00nqgppw8/2c315824d9e8d4e1c8aeaa014e32df52.jpeg"
    },
    {
        id: 11,
        name: "Lattafa Yara",
        category: "Women",
        description: "A sweet, creamy and feminine fragrance.",
        price: 380,
        image: "https://www.secretsperfumeria.com/web/image/product.product/12425/image_1024/%5B6291108730515%5D%20YARA%20100ML%20EDP%20LATTAFA%20DAMA?unique=e6dfc95"
    },
    {
        id: 12,
        name: "Lattafa Khamrah",
        category: "Unisex",
        description: "A warm, sweet and spicy fragrance.",
        price: 500,
        image: "https://www.myperfumeshop.in/cdn/shop/products/lattafa-khamrah-edp-perfume-cologne-600007.jpg?v=1702195562&width=1125"
    },
    {
        id: 13,
        name: "Victoria's Secret Bare Vanilla",
        category: "Body Splash",
        description: "A soft, sweet vanilla fragrance mist.",
        price: 250,
        image: "https://xcdn.next.co.uk/Common/Items/Default/Default/ItemImages/3_4Ratio/SearchINT/Lge/H83951.jpg?im=Resize%2Cwidth%3D450"
    }
];

function makeProductPlaceholder(name, category) {
    const safeName = name.replace(/[&<>"']/g, "");
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">
            <rect width="100%" height="100%" fill="#171717"/>
            <circle cx="300" cy="235" r="125" fill="#29231c"/>
            <rect x="250" y="125" width="100" height="45" rx="8" fill="#b99a5b"/>
            <rect x="220" y="170" width="160" height="220" rx="25" fill="#403526" stroke="#b99a5b" stroke-width="4"/>
            <text x="300" y="275" text-anchor="middle" font-family="Georgia" font-size="22" fill="#f5e7c5">QÉLVARA</text>
            <text x="300" y="310" text-anchor="middle" font-family="Arial" font-size="13" fill="#f5e7c5">SCENTS</text>
            <text x="300" y="455" text-anchor="middle" font-family="Arial" font-size="20" fill="#ffffff">${safeName}</text>
            <text x="300" y="490" text-anchor="middle" font-family="Arial" font-size="14" fill="#c5a96c">${category}</text>
            <text x="300" y="550" text-anchor="middle" font-family="Arial" font-size="12" fill="#aaaaaa">PRODUCT IMAGE PENDING</text>
        </svg>
    `;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function formatMoney(amount) {
    return CURRENCY + " " + Number(amount).toFixed(2);
}

let cart = [];

try {
    const storedCart = JSON.parse(localStorage.getItem("qelvaraCart"));
    if (Array.isArray(storedCart)) {
        cart = storedCart.reduce(function(validItems, storedItem) {
            const product = products.find(function(item) {
                return item.id === Number(storedItem.id);
            });
            const quantity = Math.floor(Number(storedItem.quantity));

            if (product && Number.isFinite(quantity) && quantity > 0) {
                validItems.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: quantity
                });
            }
            return validItems;
        }, []);
    }
} catch (error) {
    cart = [];
}

function saveCart() {
    localStorage.setItem("qelvaraCart", JSON.stringify(cart));
}

function displayProducts(category) {
    const productList = document.getElementById("product-list");
    if (!productList) {
        console.error("Product list element #product-list was not found.");
        return;
    }

    const selectedCategory = category || "All";
    const filteredProducts = selectedCategory === "All"
        ? products
        : products.filter(function(product) {
            return product.category.toLowerCase() === selectedCategory.toLowerCase();
        });

    if (filteredProducts.length === 0) {
        productList.innerHTML = "<p>No products found in this category.</p>";
        return;
    }

    productList.innerHTML = filteredProducts.map(function(product) {
        return `
            <div class="product-card">
                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='${makeProductPlaceholder(product.name, product.category)}';"
                    >
                </div>
                <div class="product-info">
                    <p class="product-category">${product.category}</p>
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <h4>${formatMoney(product.price)}</h4>
                    <button
                        type="button"
                        class="add-to-cart"
                        onclick="addToCart(${product.id})"
                    >Add to Cart</button>
                </div>
            </div>
        `;
    }).join("");
}

function addToCart(productId) {
    const product = products.find(function(item) {
        return item.id === Number(productId);
    });

    if (!product) {
        console.error("Product not found:", productId);
        return;
    }

    const existingItem = cart.find(function(item) {
        return item.id === product.id;
    });

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCart();
    toggleCart(true);
}

function changeQuantity(productId, change) {
    const item = cart.find(function(product) {
        return product.id === Number(productId);
    });
    if (!item) return;

    item.quantity += Number(change);
    if (item.quantity <= 0) {
        cart = cart.filter(function(product) {
            return product.id !== Number(productId);
        });
    }

    saveCart();
    updateCart();
}

function removeFromCart(productId) {
    cart = cart.filter(function(item) {
        return item.id !== Number(productId);
    });
    saveCart();
    updateCart();
}

function updateCart() {
    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    const totalQuantity = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);
    const totalPrice = cart.reduce(function(total, item) {
        return total + item.price * item.quantity;
    }, 0);

    if (cartCount) cartCount.textContent = totalQuantity;
    if (cartTotal) cartTotal.textContent = formatMoney(totalPrice);

    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = "<p>Your cart is empty.</p>";
        } else {
            cartItems.innerHTML = cart.map(function(item) {
                return `
                    <div class="cart-item">
                        <div class="cart-item-details">
                            <h4>${item.name}</h4>
                            <p>${formatMoney(item.price)}</p>
                            <div class="quantity-controls">
                                <button type="button" onclick="changeQuantity(${item.id}, -1)">−</button>
                                <span>${item.quantity}</span>
                                <button type="button" onclick="changeQuantity(${item.id}, 1)">+</button>
                            </div>
                        </div>
                        <button type="button" class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                `;
            }).join("");
        }
    }

    updateCheckoutSummary();
}

function updateCheckoutSummary() {
    const summary = document.getElementById("checkout-order-summary");
    const checkoutTotal = document.getElementById("checkout-total");
    const total = cart.reduce(function(sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    if (summary) {
        summary.innerHTML = cart.length
            ? cart.map(function(item) {
                return `<p>${item.name} × ${item.quantity} <strong>${formatMoney(item.price * item.quantity)}</strong></p>`;
            }).join("")
            : "<p>No items in your cart.</p>";
    }
    if (checkoutTotal) checkoutTotal.textContent = "Total: " + formatMoney(total);
}

function toggleCart(forceOpen) {
    const cartOverlay = document.getElementById("cart-overlay");
    if (!cartOverlay) {
        console.error("Cart panel #cart-overlay was not found.");
        return;
    }

    const shouldOpen = typeof forceOpen === "boolean"
        ? forceOpen
        : !cartOverlay.classList.contains("active");
    cartOverlay.classList.toggle("active", shouldOpen);
}

function closeCart() {
    const cartOverlay = document.getElementById("cart-overlay");
    if (cartOverlay) cartOverlay.classList.remove("active");
}

function openCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add a product first.");
        return;
    }

    const checkoutOverlay = document.getElementById("checkout-overlay");
    if (!checkoutOverlay) {
        console.error("Checkout panel #checkout-overlay was not found.");
        return;
    }

    closeCart();
    updateCheckoutSummary();
    checkoutOverlay.classList.add("active");
}

function closeCheckout() {
    const checkoutOverlay = document.getElementById("checkout-overlay");
    if (checkoutOverlay) checkoutOverlay.classList.remove("active");
}

function displayPaymentOptions() {
    const choices = document.getElementById("payment-method-choices");
    if (!choices) return;

    choices.innerHTML = `
        <label>
            <input type="radio" name="payment-method" value="MTN Mobile Money" checked required>
            MTN Mobile Money
        </label>
        <label>
            <input type="radio" name="payment-method" value="Telecel Cash">
            Telecel Cash
        </label>
        <label>
            <input type="radio" name="payment-method" value="AT Money">
            AT Money
        </label>
        <p>Mobile Money payment instructions will be provided after your order is sent to WhatsApp.</p>
    `;
}

function submitOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    const getValue = function(id) {
        const element = document.getElementById(id);
        return element ? element.value.trim() : "";
    };

    const customerName = getValue("customer-name");
    const customerPhone = getValue("customer-phone");
    const region = getValue("delivery-region");
    const city = getValue("delivery-city");
    const address = getValue("customer-address");
    const gps = getValue("ghana-post-gps");
    const paymentElement = document.querySelector(
        'input[name="payment-method"]:checked'
    );

    if (!customerName || !customerPhone || !region || !city || !address) {
        alert("Please complete all required delivery details.");
        return;
    }

    if (!paymentElement) {
        alert("Please select a Mobile Money payment method.");
        return;
    }

    const total = cart.reduce(function(sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    let message = "QÉLVARA SCENTS - NEW ORDER\n\n";
    message += "CUSTOMER DETAILS\n";
    message += "Name: " + customerName + "\n";
    message += "Phone: " + customerPhone + "\n\n";
    message += "DELIVERY DETAILS\n";
    message += "Region: " + region + "\n";
    message += "City/Town: " + city + "\n";
    message += "Address: " + address + "\n";
    if (gps) message += "Ghana Post GPS: " + gps + "\n";
    message += "\nPAYMENT METHOD\n" + paymentElement.value + "\n";
    message += "\nORDER DETAILS\n";

    cart.forEach(function(item) {
        message += item.name + " x " + item.quantity +
            " - " + formatMoney(item.price * item.quantity) + "\n";
    });

    message += "\nTOTAL: " + formatMoney(total);
    message += "\n\nPlease provide Mobile Money payment instructions.";

    const whatsappURL =
        "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(message);
    window.open(whatsappURL, "_blank");
}

document.addEventListener("DOMContentLoaded", function() {
    displayProducts();
    updateCart();

    const checkoutForm = document.getElementById("checkout-form");
    if (checkoutForm) {
        checkoutForm.addEventListener("submit", submitOrder);
    }

    const deliveryRegion = document.getElementById("delivery-region");
    const paymentOptions = document.getElementById("payment-options");
    if (deliveryRegion && paymentOptions) {
        deliveryRegion.addEventListener("change", function() {
            if (deliveryRegion.value) {
                paymentOptions.style.display = "block";
                displayPaymentOptions();
            } else {
                paymentOptions.style.display = "none";
                const choices = document.getElementById("payment-method-choices");
                if (choices) choices.innerHTML = "";
            }
        });
    }

    const cartOverlay = document.getElementById("cart-overlay");
    if (cartOverlay) {
        cartOverlay.addEventListener("click", function(event) {
            if (event.target === cartOverlay) closeCart();
        });
    }

    const checkoutOverlay = document.getElementById("checkout-overlay");
    if (checkoutOverlay) {
        checkoutOverlay.addEventListener("click", function(event) {
            if (event.target === checkoutOverlay) closeCheckout();
        });
    }
});

window.products = products;
window.displayProducts = displayProducts;
window.addToCart = addToCart;
window.updateCart = updateCart;
window.changeQuantity = changeQuantity;
window.removeFromCart = removeFromCart;
window.toggleCart = toggleCart;
window.closeCart = closeCart;
window.openCheckout = openCheckout;
window.closeCheckout = closeCheckout;
window.submitOrder = submitOrder;
