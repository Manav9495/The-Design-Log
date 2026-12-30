/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
(function () {
    emailjs.init({
        publicKey: "4YX206oHbzTGwHwXG", // ✅ Your EmailJS public key
    });
})();

const form = document.getElementById('contactForm');
const btn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const loader = document.getElementById('loader');
const alertBox = document.getElementById('formAlert');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Start loading animation
    btn.classList.add("loading");
    btnText.textContent = "Sending...";
    loader.style.display = "inline-block";

    const now = new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour12: true,
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    // Prepare email parameters (MUST match your EmailJS template variables)
    const templateParams = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
        time: now
    };

    // Send email
    emailjs.send("service_ugn2ecu", "template_17katiu", templateParams)
        .then(() => {
            loader.style.display = "none";
            btnText.textContent = "Sent ✅";
            alertBox.className = "alert alert-success";
            alertBox.textContent = "Message sent successfully!";
            alertBox.classList.remove("d-none");
            form.reset();
            setTimeout(() => {
                btnText.textContent = "Send Message";
                alertBox.classList.add("d-none");
            }, 3000);
        })
        .catch((error) => {
            console.error("❌ Error:", error);
            loader.style.display = "none";
            btnText.textContent = "Try Again";
            alertBox.className = "alert alert-danger";
            alertBox.textContent = "Something went wrong. Please try again later.";
            alertBox.classList.remove("d-none");
            setTimeout(() => {
                btnText.textContent = "Send Message";
                alertBox.classList.add("d-none");
            }, 3000);
        });
});

/* Share Button Logic for Blog Posts */
document.addEventListener('DOMContentLoaded', function () {
  const shareBtn = document.querySelector('.share-post-btn');
  if (!shareBtn) return;

  shareBtn.addEventListener('click', async () => {
    const url = window.location.href;
    const title = document.title;

    try {
      await navigator.clipboard.writeText(url);
      // Transient feedback
      shareBtn.textContent = 'Copied!';
      shareBtn.style.color = 'var(--accent-color)';
      setTimeout(() => {
        shareBtn.textContent = 'Share';
        shareBtn.style.color = '';
      }, 2000);
    } catch (err) {
      // Fallback for older browsers
      const fallbackUrl = prompt('Copy URL:', url);
      if (fallbackUrl) {
        try {
          navigator.clipboard && navigator.clipboard.writeText(fallbackUrl);
        } catch (e) {
          // Ignored
        }
      }
    }
  });
});
