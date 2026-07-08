document.addEventListener("DOMContentLoaded", function() {
    const gossipForm = document.getElementById("gossipForm");
    const gossipText = document.getElementById("gossipText");
    const gossipWall = document.getElementById("gossipWall");

   
    let isAdminUnlocked = true;

    function displayGossip() {
        const savedGossip = JSON.parse(localStorage.getItem("campusGossip")) || [];
        gossipWall.innerHTML = "";
        
        if (savedGossip.length === 0) {
            gossipWall.innerHTML = `<p class="no-gossip">The wall is empty... Be the first to spill some tea! 🤫</p>`;
            return;
        }

        
        savedGossip.slice().reverse().forEach(function(item, visualIndex) {
            
            const originalIndex = savedGossip.length - 1 - visualIndex;
            
            const card = document.createElement("div");
            card.className = "gossip-sticky-card";
            
            let cardHTML = `
                <div class="sticky-header">
                    <span>🕵️ Anonymous Post</span>
                    <small>${item.date}</small>
                </div>
                <p class="sticky-text">"${item.text}"</p>
            `;

            if (isAdminUnlocked) {
                cardHTML += `
                    <button class="delete-gossip-btn" data-index="${originalIndex}">
                        🗑️ Delete Post
                    </button>
                `;
            }

            card.innerHTML = cardHTML;
            gossipWall.appendChild(card);
        });

        const deleteButtons = document.querySelectorAll(".delete-gossip-btn");
        deleteButtons.forEach(button => {
            button.addEventListener("click", function() {
                const targetIndex = this.getAttribute("data-index");
                deleteGossipItem(targetIndex);
            });
        });
    }

    
    function deleteGossipItem(index) {
        const currentList = JSON.parse(localStorage.getItem("campusGossip")) || [];
        
        
        currentList.splice(index, 1);
        
        
        localStorage.setItem("campusGossip", JSON.stringify(currentList));
        
        
        displayGossip();
    }

    
    if (gossipForm) {
        gossipForm.addEventListener("submit", function(event) {
            event.preventDefault();
            const textValue = gossipText.value.trim();
            if (textValue === "") return;

            const options = { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' };
            const formattedDate = new Date().toLocaleDateString("en-US", options);

            const newGossipItem = { text: textValue, date: formattedDate };
            const currentList = JSON.parse(localStorage.getItem("campusGossip")) || [];
            currentList.push(newGossipItem);
            localStorage.setItem("campusGossip", JSON.stringify(currentList));

            gossipForm.reset();
            displayGossip();
        });
    }

    window.addEventListener("keydown", function(event) {
        if (event.ctrlKey && event.shiftKey && event.code === "KeyA") {
            const password = prompt("Enter Admin Password to delete posts:");
            
            if (password === "schooladmin123") {
                isAdminUnlocked = true;
                alert("🔓 Admin Mode Unlocked! Delete buttons are now visible on the wall.");
                displayGossip();
            } else {
                alert("❌ Incorrect password access denied.");
            }
        }
    });

    
    displayGossip();
});
