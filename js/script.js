/* =========================================================
   Game Nova - Main jQuery & UI Interaction Controller
   ========================================================= */

$(function () {
  initNavbar();
  initSmoothScrolling();
  initScrollToTop();
  initNewsletterForm();

  // Page-specific initializers
  if ($('#featured-games-grid').length) initHomepage();
  if ($('#all-games-grid').length) initAllGamesPage();
  if ($('#game-details-page').length) initGameDetailsPage();
  if ($('#leaderboard-table').length) initLeaderboardPage();
  if ($('#login-form').length) initLoginPage();
  if ($('#register-form').length) initRegisterPage();
  if ($('#profile-page').length) initProfilePage();
  if ($('#contact-form').length) initContactPage();

  // Listen for live scores sent by embedded playable games
  window.addEventListener('message', function (event) {
    if (event.data && event.data.type === 'GAME_NOVA_SCORE') {
      NovaStorage.recordScore(event.data.gameId, event.data.score);
      showToast('Score saved: ' + event.data.score + ' pts!');
      if ($('#player-best-score').length) {
        updatePlayerBestBadge(event.data.gameId);
      }
    }
  });
});

/* ---------------------------------------------------------
   Toast Notification Helper
   --------------------------------------------------------- */
function showToast(message) {
  let $container = $('.toast-container');
  if (!$container.length) {
    $container = $('<div class="toast-container"></div>').appendTo('body');
  }
  const $toast = $('<div class="toast"></div>').text(message).hide();
  $container.append($toast);
  $toast.fadeIn(200);
  setTimeout(function () {
    $toast.fadeOut(300, function () {
      $(this).remove();
    });
  }, 2600);
}

/* ---------------------------------------------------------
   Navbar, Mobile Menu & Auth State Pill
   --------------------------------------------------------- */
function initNavbar() {
  const $navLinks = $('.nav-links');
  $('.nav-toggle').on('click', function () {
    $navLinks.slideToggle(220).toggleClass('open');
  });

  // Close mobile menu when clicking a link on small screens
  $('.nav-links a').on('click', function () {
    if ($(window).width() <= 1080 && $navLinks.hasClass('open')) {
      $navLinks.slideUp(180).removeClass('open');
    }
  });

  // Update Auth button based on current demo session
  const user = NovaStorage.getCurrentUser();
  const $authSlot = $('#nav-auth-slot');
  if ($authSlot.length) {
    if (user) {
      $authSlot.html(
        '<a href="profile.html" class="user-pill">👤 ' +
          escapeHtml(user.username) +
          '</a>'
      );
    } else {
      $authSlot.html(
        '<a href="login.html" class="btn btn-primary btn-sm">Login / Sign Up</a>'
      );
    }
  }
}

/* ---------------------------------------------------------
   Smooth Scrolling & Scroll-to-Top Button
   --------------------------------------------------------- */
function initSmoothScrolling() {
  $('a[href*="#"]').on('click', function (e) {
    const href = $(this).attr('href');
    if (!href || href === '#') return;

    const parts = href.split('#');
    const pathPart = parts[0];
    const hash = parts[1];
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    if ((!pathPart || pathPart === currentPage) && hash) {
      const $target = $('#' + hash);
      if ($target.length) {
        e.preventDefault();
        $('html, body').animate(
          { scrollTop: $target.offset().top - 80 },
          550
        );
      }
    }
  });
}

function initScrollToTop() {
  const $btn = $('<button class="scroll-top-btn" aria-label="Scroll to top">▲</button>').appendTo('body');
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 360) {
      $btn.fadeIn(200).css('display', 'grid');
    } else {
      $btn.fadeOut(200);
    }
  });
  $btn.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 500);
  });
}

/* ---------------------------------------------------------
   Newsletter Footer Form
   --------------------------------------------------------- */
function initNewsletterForm() {
  $('.newsletter-form').on('submit', function (e) {
    e.preventDefault();
    const $input = $(this).find('input[type="email"]');
    const email = $.trim($input.val());
    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address.');
      return;
    }
    const list = NovaStorage.read(NovaStorage.KEYS.NEWSLETTER, []);
    if (!list.includes(email)) {
      list.push(email);
      NovaStorage.write(NovaStorage.KEYS.NEWSLETTER, list);
    }
    $input.val('');
    showToast('Subscribed to Game Nova updates!');
  });
}

/* ---------------------------------------------------------
   Reusable Game Card Renderer & Favorite Handler
   --------------------------------------------------------- */
function createGameCardHtml(game) {
  const isFav = NovaStorage.isFavorite(game.id);
  const favClass = isFav ? 'active' : '';
  const favIcon = isFav ? '♥' : '♡';

  return (
    '<article class="game-card" data-id="' + game.id + '">' +
      '<div class="game-thumb-wrap">' +
        '<a href="game-details.html?id=' + encodeURIComponent(game.id) + '">' +
          '<img src="' + game.thumbnail + '" alt="' + escapeHtml(game.title) + '" loading="lazy">' +
        '</a>' +
        '<div class="game-badges">' +
          '<span class="badge-cat">' + escapeHtml(game.category) + '</span>' +
          '<span class="badge-rating">★ ' + game.rating.toFixed(1) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="game-body">' +
        '<h3 class="game-title">' + escapeHtml(game.title) + '</h3>' +
        '<p class="game-desc">' + escapeHtml(game.description) + '</p>' +
        '<div class="game-actions">' +
          '<a href="game-details.html?id=' + encodeURIComponent(game.id) + '" class="btn btn-primary btn-sm btn-play">▶ Play Now</a>' +
          '<button type="button" class="btn btn-icon js-fav-btn ' + favClass + '" data-id="' + game.id + '" title="Toggle Favorite" aria-label="Toggle Favorite">' +
            favIcon +
          '</button>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

function bindFavoriteButtons($scope) {
  const $root = $scope || $(document);
  $root.off('click.fav', '.js-fav-btn').on('click.fav', '.js-fav-btn', function () {
    const $btn = $(this);
    const gameId = $btn.data('id');
    const added = NovaStorage.toggleFavorite(gameId);

    // Sync all favorite buttons for this game across the page
    $('.js-fav-btn[data-id="' + gameId + '"]').each(function () {
      $(this)
        .toggleClass('active', added)
        .text(added ? '♥' : '♡');
    });

    showToast(added ? 'Added to Favorites!' : 'Removed from Favorites.');
    if ($('#profile-favorites-grid').length) {
      renderProfileFavorites();
    }
  });
}

/* ---------------------------------------------------------
   Homepage Renderer
   --------------------------------------------------------- */
function initHomepage() {
  // Featured Games
  const featured = GAME_NOVA_CATALOG.filter(g => g.featured);
  $('#featured-games-grid').html(featured.map(createGameCardHtml).join(''));

  // Trending Games
  const trending = GAME_NOVA_CATALOG.filter(g => g.trending).slice(0, 3);
  $('#trending-games-grid').html(trending.map(createGameCardHtml).join(''));

  // Categories
  const catHtml = GAME_NOVA_CATEGORIES.map(function (cat) {
    const count = GAME_NOVA_CATALOG.filter(g => g.category === cat.id).length;
    return (
      '<a href="games.html?category=' + encodeURIComponent(cat.id) + '" class="category-card">' +
        '<div class="category-icon">' + cat.icon + '</div>' +
        '<div class="category-info">' +
          '<h3>' + escapeHtml(cat.name) + '</h3>' +
          '<p>' + escapeHtml(cat.desc) + ' (' + count + ')</p>' +
        '</div>' +
      '</a>'
    );
  }).join('');
  $('#categories-grid').html(catHtml);

  // Recently Played (if any)
  const recentIds = NovaStorage.getRecent();
  if (recentIds.length > 0) {
    const recentGames = recentIds
      .map(id => GAME_NOVA_CATALOG.find(g => g.id === id))
      .filter(Boolean)
      .slice(0, 3);
    if (recentGames.length > 0) {
      $('#recent-games-section').show();
      $('#recent-games-grid').html(recentGames.map(createGameCardHtml).join(''));
    }
  }

  // Latest News
  const newsHtml = GAME_NOVA_NEWS.map(function (item) {
    return (
      '<article class="news-card">' +
        '<img src="' + item.image + '" alt="' + escapeHtml(item.title) + '" loading="lazy">' +
        '<div class="news-body">' +
          '<span class="news-date">' + escapeHtml(item.date) + '</span>' +
          '<h3>' + escapeHtml(item.title) + '</h3>' +
          '<p>' + escapeHtml(item.summary) + '</p>' +
        '</div>' +
      '</article>'
    );
  }).join('');
  $('#news-grid').html(newsHtml);

  bindFavoriteButtons();
}

/* ---------------------------------------------------------
   All Games Page (Search, Category Filter, Sort)
   --------------------------------------------------------- */
function initAllGamesPage() {
  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get('category') || 'All';
  let searchQuery = params.get('q') || '';
  let sortMode = 'popular';

  // Render Category Pills
  const pills = ['All'].concat(GAME_NOVA_CATEGORIES.map(c => c.id));
  const pillsHtml = pills.map(function (cat) {
    const active = cat.toLowerCase() === activeCategory.toLowerCase() ? 'active' : '';
    return '<button type="button" class="filter-pill ' + active + '" data-cat="' + cat + '">' + cat + '</button>';
  }).join('');
  $('#category-pills').html(pillsHtml);

  if (searchQuery) {
    $('#game-search-input').val(searchQuery);
  }

  function renderFilteredGames() {
    let list = GAME_NOVA_CATALOG.slice();

    if (activeCategory !== 'All') {
      list = list.filter(g => g.category.toLowerCase() === activeCategory.toLowerCase());
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        g =>
          g.title.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q)
      );
    }

    if (sortMode === 'popular') {
      list.sort((a, b) => b.plays - a.plays);
    } else if (sortMode === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortMode === 'az') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortMode === 'za') {
      list.sort((a, b) => b.title.localeCompare(a.title));
    }

    const $grid = $('#all-games-grid');
    $('#results-count').text('Showing ' + list.length + ' of ' + GAME_NOVA_CATALOG.length + ' playable games');

    if (list.length === 0) {
      $grid.html(
        '<div class="empty-state">' +
          '<h3>No games matched your search</h3>' +
          '<p style="color:var(--text-secondary);margin:0.5rem 0 1rem;">Try clearing your search or choosing another category.</p>' +
          '<button type="button" id="reset-filters-btn" class="btn btn-outline btn-sm">Reset Filters</button>' +
        '</div>'
      );
      return;
    }

    $grid.hide().html(list.map(createGameCardHtml).join('')).fadeIn(180);
    bindFavoriteButtons($grid);
  }

  $('#category-pills').on('click', '.filter-pill', function () {
    $('.filter-pill').removeClass('active');
    $(this).addClass('active');
    activeCategory = $(this).data('cat');
    renderFilteredGames();
  });

  $('#game-search-input').on('input', function () {
    searchQuery = $.trim($(this).val());
    renderFilteredGames();
  });

  $('#game-sort-select').on('change', function () {
    sortMode = $(this).val();
    renderFilteredGames();
  });

  $(document).on('click', '#reset-filters-btn', function () {
    activeCategory = 'All';
    searchQuery = '';
    sortMode = 'popular';
    $('#game-search-input').val('');
    $('#game-sort-select').val('popular');
    $('.filter-pill').removeClass('active').first().addClass('active');
    renderFilteredGames();
  });

  renderFilteredGames();
}

/* ---------------------------------------------------------
   Game Details & Responsive Game Player Page
   --------------------------------------------------------- */
function initGameDetailsPage() {
  const params = new URLSearchParams(window.location.search);
  const gameId = params.get('id') || GAME_NOVA_CATALOG[0].id;
  const game = GAME_NOVA_CATALOG.find(g => g.id === gameId) || GAME_NOVA_CATALOG[0];

  // Track recently played
  NovaStorage.addRecent(game.id);
  document.title = game.title + ' | Game Nova';

  $('#detail-title').text(game.title);
  $('#detail-category').text(game.category);
  $('#detail-rating').text('★ ' + game.rating.toFixed(1));
  $('#detail-description').text(game.fullDescription);
  $('#detail-controls').text(game.controls);
  $('#detail-difficulty').text(game.difficulty);
  $('#detail-plays').text(game.plays.toLocaleString() + '+');
  $('#game-player-frame').attr('src', game.playUrl);
  $('#open-standalone-btn').attr('href', game.playUrl);

  const playerFrame = document.getElementById('game-player-frame');
  if (playerFrame) {
    $(playerFrame).on('load', function () {
      try {
        playerFrame.contentWindow.focus();
      } catch (err) {
        // Ignore cross-origin focus issues
      }
    });

    // Forward arrow / WASD / Space keys from parent page to embedded game iframe
    $(document).on('keydown.gameBridge keyup.gameBridge', function (e) {
      if ($(e.target).is('input, textarea, select')) return;
      const k = e.key;
      const tracked = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D', 'Enter'];
      if (tracked.indexOf(k) !== -1) {
        if (k !== 'Enter') e.preventDefault();
        if (playerFrame.contentWindow) {
          playerFrame.contentWindow.postMessage(
            { type: 'GAME_NOVA_KEY', phase: e.type, key: k },
            '*'
          );
        }
      }
    });
  }

  // Favorite button state
  const isFav = NovaStorage.isFavorite(game.id);
  $('#detail-fav-btn')
    .data('id', game.id)
    .toggleClass('active', isFav)
    .html(isFav ? '♥ Favorited' : '♡ Add to Favorites');

  $('#detail-fav-btn').on('click', function () {
    const added = NovaStorage.toggleFavorite(game.id);
    $(this)
      .toggleClass('active', added)
      .html(added ? '♥ Favorited' : '♡ Add to Favorites');
    showToast(added ? 'Added to Favorites!' : 'Removed from Favorites.');
  });

  // Fullscreen toggle for the responsive game container
  $('#fullscreen-btn').on('click', function () {
    const elem = document.getElementById('player-stage');
    if (!document.fullscreenElement) {
      if (elem.requestFullscreen) elem.requestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  });

  // Reload iframe button
  $('#reload-game-btn').on('click', function () {
    const frame = document.getElementById('game-player-frame');
    frame.src = game.playUrl;
    showToast('Game restarted.');
  });

  updatePlayerBestBadge(game.id);

  // Related games
  const related = GAME_NOVA_CATALOG.filter(g => g.id !== game.id).slice(0, 3);
  $('#related-games-grid').html(related.map(createGameCardHtml).join(''));
  bindFavoriteButtons();
}

function updatePlayerBestBadge(gameId) {
  const board = NovaStorage.getLeaderboard().filter(e => e.gameId === gameId);
  const top = board.length ? Math.max.apply(null, board.map(e => e.score)) : 0;
  $('#player-best-score').text(top > 0 ? top + ' pts' : 'No score yet');
}

/* ---------------------------------------------------------
   Leaderboard Page
   --------------------------------------------------------- */
function initLeaderboardPage() {
  const $select = $('#leaderboard-game-filter');
  GAME_NOVA_CATALOG.forEach(function (g) {
    $select.append('<option value="' + g.id + '">' + escapeHtml(g.title) + '</option>');
  });

  function renderBoard(filterGameId) {
    let entries = NovaStorage.getLeaderboard().slice();
    if (filterGameId && filterGameId !== 'all') {
      entries = entries.filter(e => e.gameId === filterGameId);
    }
    entries.sort((a, b) => b.score - a.score);

    const $tbody = $('#leaderboard-body');
    if (entries.length === 0) {
      $tbody.html('<tr><td colspan="5" style="text-align:center;color:var(--text-secondary);">No scores recorded for this game yet. Play now to claim #1!</td></tr>');
      return;
    }

    const rows = entries.map(function (entry, idx) {
      const rank = idx + 1;
      const rankClass = rank <= 3 ? 'rank-' + rank : '';
      return (
        '<tr>' +
          '<td><span class="rank-badge ' + rankClass + '">' + rank + '</span></td>' +
          '<td><strong>' + escapeHtml(entry.player) + '</strong></td>' +
          '<td><a href="game-details.html?id=' + encodeURIComponent(entry.gameId) + '" style="color:var(--neon-cyan);">' + escapeHtml(entry.gameTitle) + '</a></td>' +
          '<td><strong>' + entry.score.toLocaleString() + ' pts</strong></td>' +
          '<td style="color:var(--text-secondary);">' + escapeHtml(entry.date) + '</td>' +
        '</tr>'
      );
    }).join('');

    $tbody.hide().html(rows).fadeIn(180);
  }

  $select.on('change', function () {
    renderBoard($(this).val());
  });

  renderBoard('all');
}

/* ---------------------------------------------------------
   Auth Pages (Demo localStorage Auth)
   --------------------------------------------------------- */
function initLoginPage() {
  $('#login-form').on('submit', function (e) {
    e.preventDefault();
    $('.form-error').hide();

    const email = $.trim($('#login-email').val());
    const password = $('#login-password').val();
    let valid = true;

    if (!isValidEmail(email)) {
      $('#login-email-err').text('Please enter a valid email address.').show();
      valid = false;
    }
    if (password.length < 6) {
      $('#login-password-err').text('Password must be at least 6 characters.').show();
      valid = false;
    }
    if (!valid) return;

    const result = NovaStorage.loginUser(email, password);
    if (!result.ok) {
      $('#login-form-err').text(result.message).show();
      return;
    }
    showToast('Welcome back, ' + result.user.username + '!');
    setTimeout(function () {
      window.location.href = 'profile.html';
    }, 650);
  });
}

function initRegisterPage() {
  $('#register-form').on('submit', function (e) {
    e.preventDefault();
    $('.form-error').hide();

    const name = $.trim($('#reg-name').val());
    const username = $.trim($('#reg-username').val());
    const email = $.trim($('#reg-email').val());
    const password = $('#reg-password').val();
    const confirm = $('#reg-confirm').val();
    let valid = true;

    if (name.length < 2) {
      $('#reg-name-err').text('Enter your full name.').show();
      valid = false;
    }
    if (username.length < 3) {
      $('#reg-username-err').text('Gamer tag must be at least 3 characters.').show();
      valid = false;
    }
    if (!isValidEmail(email)) {
      $('#reg-email-err').text('Enter a valid email address.').show();
      valid = false;
    }
    if (password.length < 6) {
      $('#reg-password-err').text('Password must be at least 6 characters.').show();
      valid = false;
    }
    if (password !== confirm) {
      $('#reg-confirm-err').text('Passwords do not match.').show();
      valid = false;
    }
    if (!valid) return;

    const result = NovaStorage.registerUser({
      name: name,
      username: username,
      email: email,
      password: password,
      joined: new Date().toISOString().slice(0, 10)
    });

    if (!result.ok) {
      $('#reg-form-err').text(result.message).show();
      return;
    }

    showToast('Account created! Redirecting to profile...');
    setTimeout(function () {
      window.location.href = 'profile.html';
    }, 700);
  });
}

/* ---------------------------------------------------------
   User Profile Page
   --------------------------------------------------------- */
function initProfilePage() {
  const user = NovaStorage.getCurrentUser();
  if (!user) {
    $('#profile-logged-in').hide();
    $('#profile-guest').show();
  } else {
    $('#profile-guest').hide();
    $('#profile-logged-in').show();
    $('#profile-avatar').text(user.username.charAt(0).toUpperCase());
    $('#profile-username').text(user.username);
    $('#profile-email').text(user.email + ' • Joined ' + user.joined);

    const scores = NovaStorage.getLeaderboard().filter(s => s.player === user.username);
    const totalPoints = scores.reduce((sum, s) => sum + s.score, 0);
    $('#profile-total-score').text(totalPoints.toLocaleString() + ' pts');
  }

  renderProfileFavorites();
  renderProfileRecent();

  $('#logout-btn').on('click', function () {
    NovaStorage.logout();
    showToast('Logged out.');
    setTimeout(function () {
      window.location.href = 'index.html';
    }, 500);
  });
}

function renderProfileFavorites() {
  const favIds = NovaStorage.getFavorites();
  const favGames = favIds
    .map(id => GAME_NOVA_CATALOG.find(g => g.id === id))
    .filter(Boolean);

  if (favGames.length === 0) {
    $('#profile-favorites-grid').html(
      '<div class="empty-state"><p style="color:var(--text-secondary);">No favorite games yet. Click the ♡ icon on any game card to save it here!</p></div>'
    );
    return;
  }
  $('#profile-favorites-grid').html(favGames.map(createGameCardHtml).join(''));
  bindFavoriteButtons($('#profile-favorites-grid'));
}

function renderProfileRecent() {
  const recentIds = NovaStorage.getRecent();
  const recentGames = recentIds
    .map(id => GAME_NOVA_CATALOG.find(g => g.id === id))
    .filter(Boolean);

  if (recentGames.length === 0) {
    $('#profile-recent-grid').html(
      '<div class="empty-state"><p style="color:var(--text-secondary);">You have not played any games yet. Launch any title to see your history!</p></div>'
    );
    return;
  }
  $('#profile-recent-grid').html(recentGames.map(createGameCardHtml).join(''));
  bindFavoriteButtons($('#profile-recent-grid'));
}

/* ---------------------------------------------------------
   Contact Form Validation
   --------------------------------------------------------- */
function initContactPage() {
  $('#contact-form').on('submit', function (e) {
    e.preventDefault();
    $('.form-error').hide();

    const name = $.trim($('#contact-name').val());
    const email = $.trim($('#contact-email').val());
    const subject = $.trim($('#contact-subject').val());
    const message = $.trim($('#contact-message').val());
    let valid = true;

    if (name.length < 2) {
      $('#contact-name-err').text('Please enter your name.').show();
      valid = false;
    }
    if (!isValidEmail(email)) {
      $('#contact-email-err').text('Please enter a valid email.').show();
      valid = false;
    }
    if (subject.length < 3) {
      $('#contact-subject-err').text('Please enter a subject.').show();
      valid = false;
    }
    if (message.length < 10) {
      $('#contact-message-err').text('Message must be at least 10 characters.').show();
      valid = false;
    }
    if (!valid) return;

    this.reset();
    $('#contact-success').fadeIn(220);
    showToast('Message sent! Thank you for contacting Game Nova.');
  });
}

/* ---------------------------------------------------------
   Utility Functions
   --------------------------------------------------------- */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
