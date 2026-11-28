/**
 * nav.js: dropdown menu "Series"
 *
 * Markup:
 *   <li class="linkMenu hasDropdown">
 *     <button class="dropdownToggle" aria-expanded="false" aria-controls="seriesMenu">Series</button>
 *     <ul class="submenu" id="seriesMenu"> ... </ul>
 *   </li>
 *
 * Open state = class "open" on <li class="hasDropdown"> + aria-expanded="true" on the button.
 * Showing/hiding is done in CSS: .hasDropdown.open > .submenu { display: block; }
 */
(function () {
  'use strict';

  // Lets CSS tell "JS works" from "JS failed" (see html:not(.js) in style.css).
  document.documentElement.classList.add('js');

  var dropdowns = document.querySelectorAll('.hasDropdown');
  if (!dropdowns.length) return;

  // Hover opening only for devices that really have hover (mouse, trackpad).
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)');

  // Small delay before closing on mouseleave, so the menu does not flicker
  // when the pointer crosses a gap between the button and the submenu.
  var CLOSE_DELAY = 150;

  function getToggle(item) {
    return item.querySelector('.dropdownToggle');
  }

  function open(item) {
    var toggle = getToggle(item);
    clearTimeout(item._closeTimer);
    item.classList.add('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
  }

  function close(item) {
    var toggle = getToggle(item);
    clearTimeout(item._closeTimer);
    item.classList.remove('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  function closeAll(except) {
    dropdowns.forEach(function (item) {
      if (item !== except) close(item);
    });
  }

  dropdowns.forEach(function (item) {
    var toggle = getToggle(item);
    if (!toggle) return;

    // Click / tap / Enter / Space on the button.
    toggle.addEventListener('click', function (event) {
      event.preventDefault();

      // Mouse click on a hover-capable device: the menu is already open from
      // hover, so a click must not close it. Keyboard activation has
      // event.detail === 0 and still toggles.
      if (canHover.matches && event.detail > 0) {
        closeAll(item);
        open(item);
        return;
      }

      if (item.classList.contains('open')) {
        close(item);
      } else {
        closeAll(item);
        open(item);
      }
    });

    // Arrow Down on the button opens the menu and moves focus to the first link.
    toggle.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        closeAll(item);
        open(item);
        var first = item.querySelector('.submenu a');
        if (first) first.focus();
      }
    });

    // Hover (desktop only).
    item.addEventListener('mouseenter', function () {
      if (canHover.matches) {
        closeAll(item);
        open(item);
      }
    });
    item.addEventListener('mouseleave', function () {
      if (!canHover.matches) return;
      // Keep the menu open while keyboard focus is still inside it.
      if (item.contains(document.activeElement) && document.activeElement !== document.body &&
          document.activeElement.matches(':focus-visible')) return;
      clearTimeout(item._closeTimer);
      item._closeTimer = setTimeout(function () { close(item); }, CLOSE_DELAY);
    });

    // Close when keyboard focus leaves the whole dropdown.
    item.addEventListener('focusout', function (event) {
      if (event.relatedTarget && !item.contains(event.relatedTarget)) close(item);
    });

    // Arrow keys inside the submenu.
    item.addEventListener('keydown', function (event) {
      var links = Array.prototype.slice.call(item.querySelectorAll('.submenu a'));
      var index = links.indexOf(document.activeElement);
      if (index === -1) return;

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        links[(index + 1) % links.length].focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (index === 0) {
          toggle.focus();
        } else {
          links[index - 1].focus();
        }
      }
    });
  });

  // Click outside closes everything.
  document.addEventListener('click', function (event) {
    dropdowns.forEach(function (item) {
      if (!item.contains(event.target)) close(item);
    });
  });

  // Escape closes the menu and returns focus to the button.
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    dropdowns.forEach(function (item) {
      if (item.classList.contains('open')) {
        var hadFocus = item.contains(document.activeElement);
        close(item);
        var toggle = getToggle(item);
        if (toggle && hadFocus) toggle.focus();
      }
    });
  });
})();