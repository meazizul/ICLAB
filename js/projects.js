/* =====================================================================================
   Projects.
   - Homepage: the Projects section (current projects as cards, past projects behind a button).
   - Project pages (projects/<id>/): what the project is about, the people, its papers, talks,
     videos and news.
   Project facts (title, years, summary, about, links, papers) live in js/lab-data.js. People,
   papers, videos and news are read from index.html, so adding a paper or a news line that links
   a project's paper updates its page by itself.
   ===================================================================================== */
(function ($) {
	'use strict';

	var DATA = window.ICL_DATA || {};
	var PROJECTS = DATA.projects || [], TALKS = DATA.talks || [], PEOPLE = DATA.people || {};

	function esc(s) { return $('<div>').text(s == null ? '' : String(s)).html(); }
	function norm(s) { return String(s || '').toLowerCase().replace(/\bdr\.?\s+/g, '').replace(/[.,'’]/g, '').replace(/\s+/g, ' ').trim(); }
	function firstLast(n) { var t = norm(n).split(' '); return t.length > 1 ? t[0] + ' ' + t[t.length - 1] : t[0]; }
	function isCurrent(p) { return /present/i.test(p.years || ''); }
	function doiOf(href) { var i = (href || '').indexOf('doi.org/'); return i > -1 ? href.slice(i + 8).toLowerCase() : null; }

	/* Team members, from the Our Team / Alumni cards of a document (index.html) */
	function readTeam(doc) {
		var alumniH2 = Array.prototype.filter.call(doc.querySelectorAll('h2'), function (h) { return $.trim(h.textContent) === 'Alumni'; })[0];
		return Array.prototype.map.call(doc.querySelectorAll('.team-item[data-person]'), function (card) {
			var id = card.getAttribute('data-person'), name = $.trim($(card).find('.team-item-name').text());
			var plain = name.replace(/^Dr\.?\s+/, ''), variants = [plain].concat((PEOPLE[id] || {}).aliases || []);
			return {
				id: id, name: name, plain: plain,
				role: $.trim($(card).find('.team-item-role').text()),
				photo: $(card).find('.team-item-image > img').attr('src'),
				alumni: !!(alumniH2 && (alumniH2.compareDocumentPosition(card) & 4)),
				keys: variants.map(norm), fl: variants.map(firstLast)
			};
		});
	}
	function memberFor(team, author) {
		var n = norm(author), f = firstLast(author);
		return team.filter(function (m) { return m.keys.indexOf(n) > -1 || m.fl.indexOf(f) > -1; })[0];
	}

	/* A project's papers (rows from the Publications list), lab members, and outside collaborators */
	function projectInfo(p, doc, team) {
		var papers = (p.papers || []).map(function (pid) { return doc.getElementById('pub-' + pid); }).filter(Boolean);
		papers.sort(function (a, b) { return (a.compareDocumentPosition(b) & 4) ? -1 : 1; });   /* newest first, as listed */
		var members = [], seen = {}, collaborators = [], seenC = {}, dois = {};
		function addMember(m) { if (m && !seen[m.id]) { seen[m.id] = true; members.push(m); } }
		function addCollab(name) { var k = norm(name); if (k && !seenC[k]) { seenC[k] = true; collaborators.push(name); } }
		(p.people || []).forEach(function (id) { addMember(team.filter(function (m) { return m.id === id; })[0]); });
		papers.forEach(function (el) {
			$(el).find('.pub-authors').text().split(',').map($.trim).forEach(function (a) {
				if (!a) return;
				var m = memberFor(team, a);
				if (m) addMember(m); else addCollab(a);
			});
			$(el).find('a[href*="doi.org/"]').each(function () { var d = doiOf(this.getAttribute('href')); if (d) dois[d] = true; });
		});
		(p.collaborators || []).forEach(addCollab);
		var awards = papers.filter(function (el) { return !!el.querySelector('.pub-award'); }).length;
		return { papers: papers, members: members, collaborators: collaborators, dois: dois, awards: awards };
	}

	/* ------------------------------------------------------------------ homepage section */
	function renderHome() {
		var $cur = $('#projects-current');
		if (!$cur.length) return;
		var team = readTeam(document);
		var current = PROJECTS.filter(isCurrent), past = PROJECTS.filter(function (p) { return !isCurrent(p); });

		$cur.html(current.map(function (p) { return homeCard(p, projectInfo(p, document, team), false); }).join(''));

		var $past = $('#projects-past'), $btn = $('.projects-past-toggle');
		if (past.length) {
			$past.html(past.map(function (p) { return homeCard(p, projectInfo(p, document, team), true); }).join(''));
			/* past projects stay hidden until someone asks for them */
			var closedLabel = 'See past projects (' + past.length + ') <i class="ion-chevron-down" aria-hidden="true"></i>';
			var openLabel = 'Hide past projects <i class="ion-chevron-up" aria-hidden="true"></i>';
			$past.prop('hidden', true);
			$btn.html(closedLabel).prop('hidden', false).on('click', function () {
				var open = $past.prop('hidden');
				$past.prop('hidden', !open);
				$btn.attr('aria-expanded', open ? 'true' : 'false').html(open ? openLabel : closedLabel);
			});
		}
	}

	function homeCard(p, info, small) {
		var href = 'projects/' + p.id + '/';
		var n = info.papers.length;
		var meta = esc(p.years) + (n ? ' &middot; ' + n + ' paper' + (n > 1 ? 's' : '') : '');
		var img = '<span class="proj-card-img"><img src="' + esc(p.image) + '" alt="" loading="lazy" width="640" height="400">' +
			(small ? '' : '<span class="proj-status">Current</span>') + '</span>';
		if (small) {
			return '<a class="proj-card proj-card-past" href="' + href + '">' + img +
				'<span class="proj-card-title">' + esc(p.title) + '</span><span class="proj-card-meta">' + meta + '</span></a>';
		}
		var shown = info.members.slice(0, 5);
		var people = info.members.length ? '<span class="proj-card-people" title="' + esc(info.members.map(function (m) { return m.plain; }).join(', ')) + '">' +
			shown.map(function (m) { return '<img src="' + esc(m.photo) + '" alt="' + esc(m.plain) + '" width="30" height="30" loading="lazy">'; }).join('') +
			(info.members.length > 5 ? '<span class="proj-more">+' + (info.members.length - 5) + '</span>' : '') +
			'<span class="proj-people-names">' + esc(info.members.map(function (m) { return m.plain.split(' ')[0]; }).join(', ')) + '</span></span>' : '';
		return '<a class="proj-card" href="' + href + '">' + img + '<span class="proj-card-body">' +
			'<span class="proj-card-title">' + esc(p.title) + '</span><span class="proj-card-meta">' + meta + '</span>' +
			'<span class="proj-card-summary">' + esc(p.summary) + '</span>' + people + '</span></a>';
	}

	/* ------------------------------------------------------------------ project page */
	function renderProjectPage() {
		var $root = $('#project');
		if (!$root.length) return;
		var params = (function () { try { return new URLSearchParams(location.search); } catch (e) { return null; } })();
		var id = (document.documentElement.getAttribute('data-project') || (params && params.get('id')) || '').toLowerCase();
		var p = PROJECTS.filter(function (x) { return x.id === id; })[0];
		function message(html) { $root.html('<div class="container"><div class="person-message">' + html + '</div></div>'); }
		if (!p) { message('<h1>Project not found</h1><p>See all of the lab’s <a href="projects/">projects</a>.</p>'); return; }
		if (!window.fetch || !window.DOMParser) { message('<p>This browser cannot load project pages. See the <a href="projects/">projects</a> on the homepage.</p>'); return; }
		fetch('index.html', { cache: 'no-cache' }).then(function (r) {
			if (!r.ok) throw new Error('HTTP ' + r.status);
			return r.text();
		}).then(function (html) {
			renderProject($root, p, new DOMParser().parseFromString(html, 'text/html'));
		}).catch(function () {
			message('<h1>Project unavailable</h1><p>The project could not be loaded. If you opened this file directly from your computer, preview the site through a local web server instead (see the README).</p>');
		});
	}

	function renderProject($root, p, doc) {
		var team = readTeam(doc), info = projectInfo(p, doc, team);
		var linkUrls = (p.links || []).map(function (l) { return l.url; }).concat(p.link && !doiOf(p.link) ? [p.link] : []);
		function sameSite(a, b) { try { return new URL(a, location.href).host === new URL(b, location.href).host; } catch (e) { return false; } }
		function mine(href) { var d = doiOf(href); return d ? !!info.dois[d] : linkUrls.some(function (u) { return sameSite(href, u); }); }

		/* talks: by paper link, or tagged with project: '<id>' */
		var talks = TALKS.filter(function (t) { return t.project === p.id || (t.links && t.links.paper && mine(t.links.paper)); });

		/* videos (Videos section) whose title links one of the project's papers */
		var videos = [];
		Array.prototype.forEach.call(doc.querySelectorAll('.post'), function (post) {
			var frame = post.querySelector('iframe[data-src*="youtube.com/embed/"], iframe[src*="youtube.com/embed/"]');
			var $t = $(post).find('.post-title a');
			if (!frame || !$t.length || !mine($t.attr('href'))) return;
			var m = (frame.getAttribute('data-src') || frame.getAttribute('src')).match(/embed\/([\w-]{6,})/);
			if (m) videos.push({ yt: m[1], title: $.trim($t.text()), link: $t.attr('href'), meta: $.trim($(post).find('.post-meta').text()).replace(/^By\s+/, '') });
		});

		/* news lines that link one of the project's papers or its website */
		var news = [];
		var newsH2 = Array.prototype.filter.call(doc.querySelectorAll('h2'), function (h) { return $.trim(h.textContent) === 'Recent News'; })[0];
		if (newsH2) {
			$(newsH2).next('p').html().split(/<br\s*\/?>/i).forEach(function (chunk) {
				var $c = $('<div>').html(chunk);
				if (!$c.find('a[href]').toArray().some(function (a) { return !$(a).hasClass('news-photos') && mine(a.getAttribute('href')); })) return;
				var date = $.trim($c.find('strong').first().text()).replace(/:$/, '');
				$c.find('strong').first().remove();
				news.push({ date: date, html: $.trim($c.html()) });
			});
		}

		document.title = p.title + ' | Interactive Computing Lab';
		var h = [];
		h.push('<div class="container">');
		h.push('<p class="proj-crumb"><a href="projects/">Projects</a> <span aria-hidden="true">/</span> ' + esc(p.title) + '</p>');
		h.push('<div class="proj-hero">');
		h.push('<div class="proj-hero-img"><img src="' + esc(p.image) + '" alt="" width="640" height="400"></div>');
		h.push('<div class="proj-hero-text">');
		h.push('<p class="proj-hero-meta">' + (isCurrent(p) ? '<span class="proj-status proj-status-inline">Current project</span>' : '<span class="proj-status proj-status-inline proj-status-past">Past project</span>') + ' ' + esc(p.years) + '</p>');
		h.push('<h1 class="proj-title">' + esc(p.title) + '</h1>');
		h.push('<p class="proj-summary">' + esc(p.summary) + '</p>');
		var btns = (p.links || []).map(function (l) {
			return '<a class="proj-btn proj-btn-primary" href="' + esc(l.url) + '" target="_blank" rel="noopener"><i class="ion-ios-world-outline" aria-hidden="true"></i> ' + esc(l.label) + '</a>';
		});
		if (info.papers.length) btns.push('<a class="proj-btn" href="#proj-papers" data-key="papers"><i class="ion-document-text" aria-hidden="true"></i> ' + info.papers.length + ' paper' + (info.papers.length > 1 ? 's' : '') + '</a>');
		if (btns.length) h.push('<p class="proj-links">' + btns.join('') + '</p>');
		h.push('</div></div>');

		var stats = [
			[info.papers.length, info.papers.length === 1 ? 'Paper' : 'Papers'], [info.awards, info.awards === 1 ? 'Award' : 'Awards'],
			[info.members.length, info.members.length === 1 ? 'Lab member' : 'Lab members'], [info.collaborators.length, info.collaborators.length === 1 ? 'Collaborator' : 'Collaborators'],
			[talks.length, talks.length === 1 ? 'Talk' : 'Talks']
		].filter(function (s) { return s[0] > 0; });
		if (stats.length) h.push('<ul class="person-stats" aria-label="Project at a glance">' + stats.map(function (s) { return '<li><strong>' + s[0] + '</strong><span>' + s[1] + '</span></li>'; }).join('') + '</ul>');
		h.push('</div>');

		var sections = [
			{ key: 'about', label: 'About', n: p.about || p.summary ? 1 : 0, count: false },
			{ key: 'people', label: 'People', n: info.members.length + info.collaborators.length },
			{ key: 'papers', label: 'Papers', n: info.papers.length },
			{ key: 'talks', label: 'Talks', n: talks.length },
			{ key: 'videos', label: 'Videos', n: videos.length },
			{ key: 'news', label: 'News', n: news.length }
		].filter(function (s) { return s.n > 0; });

		h.push('<nav class="person-tabs" aria-label="Sections on this page"><div class="container"><span class="person-tabs-name">' + esc(p.title) + '</span><div class="person-tabs-links">');
		sections.forEach(function (s) { h.push('<a href="projects/' + p.id + '/#proj-' + s.key + '" data-key="' + s.key + '">' + s.label + (s.count === false ? '' : ' <span>(' + s.n + ')</span>') + '</a>'); });
		h.push('</div></div></nav>');

		h.push('<div class="container person-body">');

		h.push(head('about', 'About'));
		h.push('<div class="proj-about"><p>' + esc(p.about || p.summary) + '</p></div></section>');

		if (info.members.length || info.collaborators.length) {
			h.push(head('people', 'People', info.members.length + info.collaborators.length));
			if (info.members.length) {
				h.push('<h3 class="proj-subhead">Lab members</h3><div class="proj-people">');
				info.members.forEach(function (m) {
					h.push('<a class="proj-person" href="people/' + esc(m.id) + '/"><img src="' + esc(m.photo) + '" alt="" width="96" height="96" loading="lazy">' +
						'<span class="proj-person-name">' + esc(m.plain) + '</span><span class="proj-person-role">' + esc(m.alumni ? 'Alumni, ' + m.role : m.role) + '</span></a>');
				});
				h.push('</div>');
			}
			if (info.collaborators.length) {
				h.push('<h3 class="proj-subhead">Collaborators</h3><p class="proj-collab">' + info.collaborators.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</p>');
			}
			h.push('</section>');
		}

		if (info.papers.length) { h.push(head('papers', 'Papers', info.papers.length)); h.push('<div class="proj-papers pub-list"></div></section>'); }

		if (talks.length) {
			h.push(head('talks', 'Talks', talks.length));
			h.push('<div class="person-grid person-grid-4">');
			talks.forEach(function (t) {
				var L = t.links || {}, b = [];
				if (L.paper) b.push('<a class="pub-btn" href="' + esc(L.paper) + '" target="_blank" rel="noopener"><i class="ion-document-text" aria-hidden="true"></i> Paper</a>');
				if (L.slides) b.push('<a class="pub-btn" href="' + esc(L.slides) + '" target="_blank" rel="noopener"><i class="ion-easel" aria-hidden="true"></i> Slides</a>');
				if (L.video) b.push('<a class="pub-btn" href="' + esc(L.video) + '" target="_blank" rel="noopener"><i class="ion-social-youtube" aria-hidden="true"></i> Video</a>');
				if (L.photos) b.push('<a class="pub-btn" href="' + esc(L.photos) + '"><i class="ion-images" aria-hidden="true"></i> Photos</a>');
				if (L.website) b.push('<a class="pub-btn" href="' + esc(L.website) + '" target="_blank" rel="noopener"><i class="ion-ios-world-outline" aria-hidden="true"></i> Website</a>');
				var who = (t.people || []).map(function (pid) { var m = team.filter(function (x) { return x.id === pid; })[0]; return m ? m.plain : pid; }).join(', ');
				h.push('<div class="person-card talk-card"><span class="person-card-img">' + (t.image ? '<img src="' + esc(t.image) + '" alt="" loading="lazy">' : '') +
					'<span class="talk-type">' + esc(t.type || 'Talk') + '</span></span>' +
					'<span class="person-card-title">' + esc(t.title) + '</span>' +
					'<span class="person-card-meta">' + esc([t.date, t.event].filter(Boolean).join(' | ')) + '</span>' +
					(t.location ? '<span class="person-card-meta">' + esc(t.location) + '</span>' : '') +
					(who ? '<span class="person-card-meta">' + esc(who) + '</span>' : '') +
					(b.length ? '<span class="person-card-links">' + b.join('') + '</span>' : '') + '</div>');
			});
			h.push('</div></section>');
		}

		if (videos.length) {
			h.push(head('videos', 'Videos', videos.length));
			h.push('<div class="person-grid person-grid-3">');
			videos.forEach(function (v) {
				h.push('<div class="person-card video-card"><a class="person-card-img video-thumb" href="https://www.youtube.com/watch?v=' + esc(v.yt) + '" aria-label="Play video: ' + esc(v.title) + '">' +
					'<img src="https://i.ytimg.com/vi/' + esc(v.yt) + '/hq720.jpg" alt="" loading="lazy" width="1280" height="720" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/' + esc(v.yt) + '/mqdefault.jpg\'">' +
					'<span class="video-play"><i class="ion-play" aria-hidden="true"></i></span></a>' +
					'<span class="person-card-title">' + esc(v.title) + '</span><span class="person-card-meta">' + esc(v.meta) + '</span></div>');
			});
			h.push('</div></section>');
		}

		if (news.length) {
			h.push(head('news', 'News', news.length));
			h.push('<ul class="proj-news">' + news.map(function (n) { return '<li><span class="proj-news-date">' + esc(n.date) + '</span><span class="proj-news-text">' + n.html + '</span></li>'; }).join('') + '</ul></section>');
		}

		h.push('<p class="proj-back"><a href="projects/"><i class="ion-arrow-left-c" aria-hidden="true"></i> All projects</a></p>');
		h.push('</div>');
		$root.html(h.join(''));

		var $list = $root.find('.proj-papers');
		info.papers.forEach(function (el) { $list.append(document.importNode(el, true)); });
		$list.find('.pub').removeAttr('id');
		$root.find('.video-thumb').magnificPopup({ type: 'iframe' });
		setupTabs($root);
	}

	function head(key, label, n) {
		return '<section id="proj-' + key + '" class="person-section" data-key="' + key + '"><h2 class="person-section-title">' + label + (n ? ' <span>(' + n + ')</span>' : '') + '</h2>';
	}

	/* sticky section tabs (and the "N papers" button): smooth scroll + highlight the section in view */
	function setupTabs($root) {
		var $tabs = $root.find('.person-tabs a');
		var offset = function () { return ($('#sticky-header').outerHeight() || 70) + ($root.find('.person-tabs').outerHeight() || 0) + 10; };
		$root.on('click', '.person-tabs a, .proj-btn[data-key]', function (e) {
			var $t = $('#proj-' + $(this).data('key'));
			if (!$t.length) return;
			e.preventDefault();
			$('html, body').animate({ scrollTop: $t.offset().top - offset() + 2 }, 500);
		});
		var $secs = $root.find('.person-section');
		function update() {
			var line = $(window).scrollTop() + offset() + 20, cur = null;
			$secs.each(function () { if ($(this).offset().top <= line) cur = $(this).data('key'); });
			$tabs.removeClass('active');
			if (cur) $tabs.filter('[data-key="' + cur + '"]').addClass('active');
		}
		$(window).on('scroll resize', update);
		update();
	}

	renderHome();
	renderProjectPage();
})(jQuery);
