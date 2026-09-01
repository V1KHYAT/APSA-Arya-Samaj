document.addEventListener("DOMContentLoaded", function() {
    const bookEl = document.getElementById("book");
    if (!bookEl) return;

    // Wait for a short moment to ensure fonts/CSS are loaded
    setTimeout(() => {
        const pageFlip = new St.PageFlip(bookEl, {
            width: 460, // base width of one page
            height: 600, // base height of one page
            size: "stretch", // stretch to fill container
            minWidth: 315,
            maxWidth: 1000,
            minHeight: 420,
            maxHeight: 1350,
            maxShadowOpacity: 0.5,
            showCover: true,
            mobileScrollSupport: false, // disable scroll to flip on mobile to prevent accidental flips
            usePortrait: true // Single page view on mobile
        });

        const pages = document.querySelectorAll('.my-page');
        pageFlip.loadFromHTML(pages);

        // Bind arrows
        document.getElementById("flip-prev").addEventListener("click", () => {
            pageFlip.flipPrev();
        });

        document.getElementById("flip-next").addEventListener("click", () => {
            pageFlip.flipNext();
        });

        // Update toolbar count if needed
        pageFlip.on("flip", (e) => {
            const countEl = document.querySelector(".niyams-toolbar__count");
            if (countEl) {
                // e.data is the target page number
                let pageStr = (e.data + 1).toString();
                if (!pageFlip.getOrientation || pageFlip.getOrientation() === 'landscape') {
                     // In landscape, we show two pages
                     if (e.data === 0) pageStr = "1";
                     else if (e.data >= pages.length - 1) pageStr = pages.length.toString();
                     else pageStr = (e.data) + "-" + (e.data + 1);
                }
                countEl.innerHTML = "PAGE <span style='color:var(--niyam-terracotta)'>" + pageStr + "</span> OF " + pages.length;
            }
        });
    }, 100);
});
