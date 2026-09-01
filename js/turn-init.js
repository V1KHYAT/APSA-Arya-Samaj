$(document).ready(function() {
    // Wait a brief moment to ensure fonts are loaded
    setTimeout(function() {
        var flipbook = $("#flipbook");
        
        // Count total pages
        var totalPages = flipbook.children().length;
        
        // Initialize turn.js
        flipbook.turn({
            width: 1000,
            height: 600,
            page: 2,
            autoCenter: true,
            gradients: true,
            elevation: 50,
            duration: 1000,
            when: {
                turning: function(event, page, view) {
                    updateDots(page);
                }
            }
        });

        // Initialize dots
        var dotContainer = $("#turn-pagination");
        for (var i = 0; i < totalPages/2; i++) {
            dotContainer.append('<div class="turn-dot" data-page="' + (i*2 + 1) + '"></div>');
        }
        
        // Initial dot state
        updateDots(1);

        // Dot click handler
        $(".turn-dot").click(function() {
            var page = $(this).data("page");
            flipbook.turn("page", page);
        });

        function updateDots(page) {
            $(".turn-dot").removeClass("active");
            var dotIndex = Math.floor((page - 1) / 2);
            $(".turn-dot").eq(dotIndex).addClass("active");
        }

        // Navigation Arrows
        $("#turn-prev").click(function() {
            flipbook.turn("previous");
        });

        $("#turn-next").click(function() {
            flipbook.turn("next");
        });

        // Keyboard navigation
        $(document).keydown(function(e) {
            if (e.keyCode == 37) {
                flipbook.turn("previous");
            } else if (e.keyCode == 39) {
                flipbook.turn("next");
            }
        });

    }, 100);
});
