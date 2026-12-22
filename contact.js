// "Contact me" buttons, shared by every page that has one.
//
// Usage: put <button type="button" class="contact-me">Contact me</button>
// anywhere on a page, then load this file at the end of the page:
//   <script src="contact.js"></script>   (or "../contact.js" from a subfolder)
//
// The e-mail address is stored back to front, in pieces, and only put
// together when a button is clicked, so robots that collect addresses from
// web pages never see it whole. To change the address, edit PARTS below:
// each piece is written backwards ("1egdolram" is "marlodge1").
(function () {
  var PARTS = ["1egdolram", "moc.liamg"];

  function address() {
    return PARTS.map(function (s) { return s.split("").reverse().join(""); })
      .join(String.fromCharCode(64));
  }

  var buttons = document.querySelectorAll(".contact-me");
  for (var i = 0; i < buttons.length; i++) {
    var b = buttons[i];
    // a plain, unobtrusive look that fits any page's own style
    b.style.font = "inherit";
    b.style.padding = "2px 14px";
    b.style.border = "1px solid currentColor";
    b.style.borderRadius = "6px";
    b.style.background = "transparent";
    b.style.color = "inherit";
    b.style.cursor = "pointer";
    b.addEventListener("click", function (e) {
      var a = address();
      e.currentTarget.textContent = a; // also show it, for visitors with no e-mail program set up
      window.location.href = "mai" + "lto:" + a;
    });
  }
})();
