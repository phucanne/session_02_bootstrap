/**
 * Main JavaScript cho Portfolio Bootstrap
 * Bài 2.3 - Comment Section UI
 */

// ==================== 1. SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== 2. CONTACT FORM HANDLER ====================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name')?.value;
        const email = document.getElementById('email')?.value;
        const message = document.getElementById('message')?.value;
        
        if (name && email && message) {
            alert(`Cảm ơn ${name}! Tin nhắn của bạn đã được gửi thành công.\nTôi sẽ phản hồi trong thời gian sớm nhất.`);
            contactForm.reset();
        } else {
            alert('Vui lòng điền đầy đủ thông tin (Họ tên, Email, Nội dung tin nhắn).');
        }
    });
}

// ==================== 3. COMMENT FORM HANDLER (Bài 2.3) ====================
const commentForm = document.getElementById('commentForm');
if (commentForm) {
    commentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('commentName')?.value || 'Khách';
        alert(`Cảm ơn ${name}! Bình luận của bạn đã được gửi và đang chờ duyệt.`);
        commentForm.reset();
    });
}

// ==================== 4. REPLY BUTTON HANDLER (Bài 2.3) ====================
document.querySelectorAll('.btn-reply').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const commentAuthor = this.closest('.comment')?.querySelector('h6')?.innerText || 'Bài viết';
        alert(`💬 Trả lời bình luận của "${commentAuthor}"\n(Tính năng đang phát triển - Demo UI)`);
    });
});

// ==================== 5. LIKE BUTTON HANDLER ====================
document.querySelectorAll('.btn-like').forEach(btn => {
    btn.addEventListener('click', function() {
        let countSpan = this.querySelector('.like-count');
        if (!countSpan) {
            countSpan = document.createElement('span');
            countSpan.className = 'like-count ms-1';
            countSpan.innerText = '1';
            this.appendChild(countSpan);
        } else {
            let current = parseInt(countSpan.innerText);
            countSpan.innerText = current + 1;
        }
        this.style.color = '#14b8a6';
    });
});

// ==================== 6. SEARCH FUNCTION (Blog) ====================
const searchInput = document.querySelector('.input-group input');
const searchBtn = document.querySelector('.input-group button');
if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', function() {
        const keyword = searchInput.value.trim();
        if (keyword) {
            alert(`🔍 Tìm kiếm: "${keyword}"\n(Tính năng đang phát triển)`);
        } else {
            alert('Vui lòng nhập từ khóa tìm kiếm.');
        }
    });
}

// ==================== 7. TAG CLOUD CLICK (Blog) ====================
document.querySelectorAll('.tag-item, .badge.bg-secondary').forEach(tag => {
    tag.addEventListener('click', function() {
        const tagText = this.innerText;
        alert(`🏷️ Xem bài viết theo tag: "${tagText}"\n(Tính năng đang phát triển)`);
    });
});

// ==================== 8. NEWSLETTER SUBSCRIBE ====================
const newsletterBtn = document.querySelector('.card.bg-primary .btn-light');
if (newsletterBtn) {
    newsletterBtn.addEventListener('click', function() {
        const emailInput = this.parentElement?.querySelector('input');
        if (emailInput && emailInput.value.trim()) {
            alert(`📧 Cảm ơn bạn đã đăng ký nhận tin!\nChúng tôi sẽ gửi bài viết mới nhất đến ${emailInput.value}`);
            emailInput.value = '';
        } else {
            alert('Vui lòng nhập email để đăng ký.');
        }
    });
}

// ==================== 9. ACTIVE NAVBAR LINK ====================
const currentPath = window.location.pathname;
document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath.split('/').pop()) {
        link.classList.add('active');
    }
});

// ==================== 10. CONSOLE LOG ====================
console.log('✅ Portfolio Bootstrap 5 - Đã sẵn sàng!');
console.log('📋 Bài 2.1: Bootstrap Conversion');
console.log('📋 Bài 2.2: Blog Layout + Sidebar');
console.log('📋 Bài 2.3: Comment Section UI');
console.log('📋 Bài 2.4: Customize Bootstrap Theme');" " 
