$(document).ready(function() {

  // Save for Later Function
  
 // Save for Later Function
if ($('.save-btn').length) {
  $('.save-btn').click(function() {
    const $btn = $(this);

    // Pull text from closest section, article, li, or .block
    const itemText = $btn.closest('section, article, li, .block').text().trim();

    // Get existing saved items
    let saved = JSON.parse(localStorage.getItem('savedItems')) || [];

    // Add new item if not already present
    if (!saved.includes(itemText)) {
      saved.push(itemText);
      localStorage.setItem('savedItems', JSON.stringify(saved));
    }

    // ✅ Animate and morph button
    $btn.addClass('saved').text('✅ Saved!');
    setTimeout(() => {
      $btn.removeClass('saved').text('💾 Save for Later');
    }, 2000);
  });
}

  // Load Saved Items (only runs on save-for-later.html)
  if ($('#saved-items').length) {
    function loadSavedItems() {
      let savedItems = JSON.parse(localStorage.getItem("savedItems")) || [];
      let container = document.getElementById("saved-items");

      if (savedItems.length === 0) {
        container.innerHTML = "<p>No items have been saved.</p>";
      } else {
        let list = "<ul>";
        savedItems.forEach(function(item) {
          list += "<li>" + item + "</li>";
        });
        list += "</ul>";
        container.innerHTML = list;
      }
    }

    loadSavedItems();
  }

});
