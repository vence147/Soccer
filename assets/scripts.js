// MVP static frontend logic
document.addEventListener('DOMContentLoaded', () => {
  // Simple data-loading for clubs, stories, gallery
  const clubs = [
    { id: 1, name: "Kisumu Stars FC", location: "Kisumu, Kenya", needs: ["balls","jerseys","training"], logo: "", bio: "Youth development club with 120 players." },
    { id: 2, name: "Lagos Lions", location: "Lagos, Nigeria", needs: ["jerseys","training","misc"], logo: "", bio: "Community club focusing on football & education." },
    { id: 3, name: "Accra City FC", location: "Accra, Ghana", needs: ["balls","training"], logo: "", bio: "Girls and boys academy with travel squads." }
  ];
  const stories = [
    { id: 1, title: "Kisumu Stars receive  footballs and jerseys", date: "2024-11-10", image: "", excerpt: "Local kids celebrate new gear." },
    { id: 2, title: "Lagos Lions gear up for regional tournament", date: "2024-12-02", image: "", excerpt: "Sponsor update and training photos." }
  ];
  const gallery = [
    { id:1, type:"image", src:"https://via.placeholder.com/600x400?text=Club+Photo", caption:"Club event" },
    { id:2, type:"image", src:"https://via.placeholder.com/600x400?text=Sponsor+Logo", caption:"Sponsor logo on jersey" },
  ];

  // Populate year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Simple clubs grid
  const clubsGrid = document.getElementById('clubs-grid');
  const clubSelect = document.getElementById('club-select');
  function renderClubs(filterChecked) {
    // filterChecked is a set of checked categories
    clubsGrid.innerHTML = '';
    const enabledNeeds = new Set();
    document.querySelectorAll('.filters input[type="checkbox"]').forEach(cb => {
      if (cb.checked) {
        enabledNeeds.add(cb.value);
      }
    });
    const items = clubs.filter(c => {
      // simple filter: if club has any need in enabledNeeds
      const hasAny = c.needs.some(n => enabledNeeds.has(n));
      return hasAny;
    });
    items.forEach(c => {
      const card = document.createElement('div');
      card.className = 'card';
      card.style.display = 'flex';
      card.style.flexDirection = 'column';
      card.style.justifyContent = 'space-between';
      const title = document.createElement('h3');
      title.textContent = c.name;
      const meta = document.createElement('p');
      meta.className = 'muted';
      meta.textContent = `${c.location} • Needs: ${c.needs.join(', ')}`;
      const btn = document.createElement('button');
      btn.className = 'btn';
      btn.textContent = 'View Profile';
      btn.addEventListener('click', () => {
        // simple modal-like reveal
        alert(`Club: ${c.name}\nLocation: ${c.location}\nNeeds: ${c.needs.join(', ')}\nBio: ${c.bio}`);
      });
      card.appendChild(title);
      card.appendChild(meta);
      card.appendChild(btn);
      clubsGrid.appendChild(card);

      // add to select
      if (![...clubSelect.options].some(o => o.value === c.name)) {
        const opt = document.createElement('option');
        opt.value = c.name;
        opt.textContent = c.name;
        clubSelect.appendChild(opt);
      }
    });
  }

  // Initialize
  renderClubs();

  // Filters change
  document.querySelectorAll('.filters input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => renderClubs());
  });

  // Donation form (demo)
  const donationForm = document.getElementById('donation-form');
  const donationStatus = document.getElementById('donation-status');
  donationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const club = document.getElementById('club-select').value;
    const type = document.getElementById('donation-type').value;
    const name = document.getElementById('donor-name').value;
    const email = document.getElementById('donor-email').value;
    if (!club) {
      donationStatus.textContent = 'Please select a club to donate to.';
      donationStatus.style.color = '#f87171';
      return;
    }
    // Demo: store in localStorage
    const donation = { club, type, name, email, date: new Date().toISOString() };
    const history = JSON.parse(localStorage.getItem('donations') || '[]');
    history.push(donation);
    localStorage.setItem('donations', JSON.stringify(history));
    donationStatus.textContent = 'Thank you! This is a front-end demo. Donation record saved locally.';
    donationStatus.style.color = '#34d399';
    donationForm.reset();
  });

  // Contact form
  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-status');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    contactStatus.textContent = 'Thank you for reaching out. We will get back to you soon (demo).';
    contactStatus.style.color = '#34d399';
    contactForm.reset();
  });

  // Stories
  const storiesList = document.getElementById('stories-list');
  stories.forEach(s => {
    const card = document.createElement('div');
    card.className = 'card';
    const t = document.createElement('h3');
    t.textContent = s.title;
    const d = document.createElement('p');
    d.className = 'muted';
    d.textContent = new Date(s.date).toLocaleDateString();
    const p = document.createElement('p');
    p.textContent = s.excerpt;
    card.appendChild(t);
    card.appendChild(d);
    card.appendChild(p);
    storiesList.appendChild(card);
  });

  // Gallery
  const galleryGrid = document.getElementById('gallery-grid');
  gallery.forEach(g => {
    const item = document.createElement('div');
    item.className = 'card';
    if (g.type === 'image') {
      const img = document.createElement('img');
      img.src = g.src;
      img.alt = g.caption || '';
      img.style.width = '100%';
      img.style.borderRadius = '8px';
      item.appendChild(img);
    } else {
      // future video placeholder
      const v = document.createElement('div');
      v.textContent = '[Video]';
      item.appendChild(v);
    }
    if (g.caption) {
      const cap = document.createElement('p');
      cap.className = 'muted';
      cap.textContent = g.caption;
      item.appendChild(cap);
    }
    galleryGrid.appendChild(item);
  });

  // Simple hash-based in-page navigation (optional polish)
  document.querySelectorAll('[data-section]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-section');
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
});
