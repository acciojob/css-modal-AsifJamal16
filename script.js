//your JS code here. If required.
let openBtn = document.getElementById("openModal");
        let modal = document.getElementById("modalBox");
        let closeBtn = document.querySelector(".close-modal");
        let modalContent = document.querySelector(".modal-content");

        // open modal
        openBtn.addEventListener("click", function() {
            modal.style.display = "flex";
            modalContent.style.animation = "slideDown 0.4s ease forwards";
        });

        // close on close button
        closeBtn.addEventListener("click", function() {
            modal.style.display = "none";
        });

        // close when clicking outside modal-content
        modal.addEventListener("click", function(e) {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });