/* main.js - entrada JS. Usar jQuery para toda la manipulación DOM/ eventos. */
$(function () {
  let products = [
    {
      id: "p1",
      name: "Caja Exploding Kittens",
      price: 17900,
      img: "assets/imgs/exploding-kittens.jpg",
      desc: "Juego de cartas divertido.",
    },
    {
      id: "p2",
      name: "Unstable Unicorns",
      price: 19900,
      img: "assets/imgs/unstable-unicorns.jpg",
      desc: "Construye tu ejército de unicornios.",
    },
    {
      id: "p3",
      name: "Encendedor Zippo",
      price: 31200,
      img: "assets/imgs/zippo.jpg",
      desc: "Encendedor clásico de colección.",
    },
    {
      id: "p4",
      name: "Cerveza 7 Vidas",
      price: 3300,
      img: "assets/imgs/cerveza-7-vidas.jpg",
      desc: "Cerveza artesanal refrescante.",
    },
  ];

  function getCart() {
    let raw = localStorage.getItem("cart");
    return raw ? JSON.parse(raw) : [];
  }

  function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function updateCartCount() {
    let cart = getCart();
    let total = 0;
    for (let item of cart) {
      total += item.qty;
    }
    $("#cart-count").text(total);
  }

  function addToCart(productId) {
    let cart = getCart();
    let found = cart.find(function (i) {
      return i.id === productId;
    });
    if (found) {
      found.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }
    saveCart(cart);
    updateCartCount();
    let p = products.find(function (p) {
      return p.id === productId;
    });
    alert((p ? p.name : "Producto") + " añadido al carrito");
  }

  function renderProducts() {
    let $grid = $("#products-grid");
    if (!$grid.length) return;
    $grid.empty();
    products.forEach(function (p) {
      let $col = $("<div>").addClass("col-12 col-sm-6 col-lg-3");
      let $card = $("<div>").addClass("card product-card");
      let $img = $("<img>")
        .addClass("card-img-top product-card__image")
        .attr("src", p.img)
        .attr("alt", p.name);
      let $body = $("<div>").addClass("product-card__body");
      let $title = $("<div>").addClass("product-card__title").text(p.name);
      let $price = $("<div>")
        .addClass("product-card__price")
        .text("$" + p.price + "CLP");
      let $actions = $("<div>").addClass("product-card__actions");
      let $btnView = $("<button>")
        .addClass("btn btn-outline-primary btn-sm me-2 js-view")
        .attr("data-id", p.id)
        .text("Ver");
      let $btnAddToCart = $("<button>")
        .addClass("btn btn-primary btn-sm js-buy")
        .attr("data-id", p.id)
        .text("Agregar al Carrito");

      $actions.append($btnView, $btnAddToCart);
      $body.append($title, $price, $actions);
      $card.append($img, $body);
      $col.append($card);
      $grid.append($col);
    });
  }

  function renderProductDetail() {
    let params = new URLSearchParams(globalThis.window.location.search);
    let id = params.get("id");
    let p = products.find(function (x) {
      return x.id === id;
    });
    if (!p) {
      $("#product-detail").html(
        '<div class="alert alert-warning">Producto no encontrado.</div>'
      );
      return;
    }
    $("#prod-img").attr("src", p.img).attr("alt", p.name);
    $("#prod-title").text(p.name);
    $("#prod-price").text("$" + p.price + "CLP");
    $("#prod-desc").text(p.desc);
    $("#prod-btn").attr("data-id", p.id);
  }

  function renderCartPage() {
    let $table = $("#cart-table");
    let $tbody = $("#cart-tbody");
    let $tfoot = $("#cart-tfoot");
    let $empty = $("#empty-cart");
    let cart = getCart();

    if (!cart.length) {
      $table.hide();
      $empty.show();
      return;
    }

    $table.show();
    $empty.hide();
    $tbody.empty();

    let total = 0;

    cart.forEach(function (item) {
      let p = products.find(function (x) {
        return x.id === item.id;
      });
      if (!p) return;
      let subtotal = p.price * item.qty;
      total += subtotal;
      let $tr = $("<tr>");
      let $tdProduct = $("<td>").append(
        $("<div>")
          .addClass("d-flex align-items-center")
          .append(
            $("<img>")
              .addClass("me-2 cart-table__img")
              .attr("src", p.img)
              .attr("alt", p.name),
            $("<div>").text(p.name)
          )
      );
      let $tdPrice = $("<td>").text("$" + p.price + "CLP");
      let $tdQty = $("<td>").append(
        $("<input>")
          .attr({ type: "number", min: 1, value: item.qty })
          .addClass("form-control form-control-sm js-qty")
          .attr("data-id", item.id)
      );
      let $tdSub = $("<td>").text("$" + subtotal + "CLP");
      let $tdRemove = $("<td>").append(
        $("<button>")
          .addClass("btn btn-sm btn-outline-danger js-remove")
          .attr("data-id", item.id)
          .text("Eliminar")
      );
      $tr.append($tdProduct, $tdPrice, $tdQty, $tdSub, $tdRemove);
      $tbody.append($tr);
    });

    $tfoot.empty();
    $tfoot.append(
      $("<tr>").append(
        $("<td>").attr("colspan", 3).addClass("text-end").text("Total:"),
        $("<td>").text("$" + total + "CLP"),
        $("<td>")
      )
    );
  }

  // eventos delegados
  $(document).on("click", ".js-buy", function (e) {
    let id = $(this).data("id");
    addToCart(id);
  });

  $(document).on("click", ".js-view", function () {
    let id = $(this).data("id");
    globalThis.window.location = "product.html?id=" + id;
  });

  $(document).on("change", ".js-qty", function () {
    let id = $(this).data("id");
    let val = Number.parseInt($(this).val(), 10) || 1;
    let cart = getCart();
    let it = cart.find(function (x) {
      return x.id === id;
    });
    if (it) {
      it.qty = val;
      saveCart(cart);
      renderCartPage();
      updateCartCount();
    }
  });

  $(document).on("click", ".js-remove", function () {
    let id = $(this).data("id");
    let cart = getCart().filter(function (x) {
      return x.id !== id;
    });
    saveCart(cart);
    renderCartPage();
    updateCartCount();
  });

  // inicializaciones por página
  renderProducts();
  renderProductDetail();
  renderCartPage();
  updateCartCount();
});
