// ======================= DATABASE TOOLS MINING BITCOIN =======================
// by kalz - tools mining untuk Termux & Kali Linux
const toolsDatabase = [
    // Termux compatible
    { name: "XMRig (Termux)", platform: "termux", desc: "CPU miner untuk RandomX (Monero) - bisa di compile di Termux.", example: "git clone https://github.com/xmrig/xmrig.git && cd xmrig/build && cmake .. && make -j4 && ./xmrig" },
    { name: "cpuminer-multi", platform: "termux", desc: "CPU miner untuk multi-algoritma (termasuk SHA-256 Bitcoin).", example: "pkg install libcurl && git clone https://github.com/tpruvot/cpuminer-multi && cd cpuminer-multi && ./build.sh && ./cpuminer -a sha256d -o stratum+tcp://pool.bitcoin.com:3333 -u WALLET -p x" },
    { name: "termux-ubuntu (proot)", platform: "termux", desc: "Install Ubuntu di Termux, lalu jalankan miner Linux native.", example: "pkg install proot-distro && proot-distro install ubuntu && proot-distro login ubuntu && apt install build-essential git -y && git clone [miner_repo]" },
    { name: "lolminer (arm64)", platform: "termux", desc: "Miner untuk GPU dan CPU, versi arm tersedia untuk HP high-end.", example: "wget https://github.com/Lolliedieb/lolMiner-releases/releases/download/1.80/lolminer_arm64_1.80.tar.gz && tar -xzf lolminer*.tar.gz && cd lolminer && ./lolMiner --algo SHA256D --pool stratum+tcp://btc.2miners.com:4040 --user WALLET" },
    // Kali Linux
    { name: "XMRig (Kali)", platform: "kali", desc: "Miner CPU performan tinggi untuk Monero / CryptoNight.", example: "sudo apt install git cmake build-essential -y && git clone https://github.com/xmrig/xmrig.git && cd xmrig && mkdir build && cd build && cmake .. && make -j$(nproc) && ./xmrig" },
    { name: "cpuminer (Kali) - Bitcoin SHA256", platform: "kali", desc: "Miner CPU untuk Bitcoin (SHA-256) via pool.", example: "git clone https://github.com/pooler/cpuminer.git && cd cpuminer && ./autogen.sh && ./configure && make && ./minerd -a sha256d -o stratum+tcp://pool.bitcoin.com:3333 -u BTC_WALLET -p x" },
    { name: "bfgminer", platform: "kali", desc: "Miner untuk ASIC dan FPGA, juga bisa CPU/GPU.", example: "sudo apt install bfgminer -y && bfgminer --help" },
    { name: "srbminer", platform: "kali", desc: "Multi-algoritma miner (SHA256, Ethash, etc).", example: "wget https://github.com/doktor83/SRBMiner-Multi/releases/download/2.4.2/SRBMiner-Multi-2-4-2-Linux.tar.xz && tar -xf SRBMiner*.tar.xz && cd SRBMiner* && ./SRBMiner-MULTI --algorithm sha256 --pool stratum+tcp://btc.2miners.com:4040 --wallet YOUR_BTC_ADDRESS" },
    { name: "cgminer", platform: "kali", desc: "Miner legacy untuk ASIC dan FPGA.", example: "sudo apt install cgminer -y && cgminer --config config.conf" },
    // tools pendukung
    { name: "screen (Termux & Kali)", platform: "termux", desc: "Menjalankan miner di background tanpa tutup session.", example: "screen -S mining ; lalu ./xmrig ; Ctrl+A D untuk detach" },
    { name: "tmux", platform: "kali", desc: "Alternatif screen, session manager.", example: "tmux new -s mine ; ./miner ; Ctrl+B D" },
    { name: "htop", platform: "termux", desc: "Monitor CPU dan RAM saat mining.", example: "pkg install htop && htop" }
];

let currentSearchTerm = "";
let currentPlatform = "all";

function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function renderTools() {
    const grid = document.getElementById("toolsGrid");
    const statsSpan = document.getElementById("stats");
    let filtered = toolsDatabase.filter(tool => {
        if (currentPlatform !== "all" && tool.platform !== currentPlatform) return false;
        if (currentSearchTerm.trim() === "") return true;
        const term = currentSearchTerm.toLowerCase();
        return tool.name.toLowerCase().includes(term) ||
               tool.desc.toLowerCase().includes(term) ||
               tool.platform.toLowerCase().includes(term) ||
               tool.example.toLowerCase().includes(term);
    });
    
    statsSpan.innerHTML = `🔧 <strong style='color:#ffaa44'>${filtered.length}</strong> tools mining dari ${toolsDatabase.length}`;
    
    if (filtered.length === 0) {
        grid.innerHTML = '<div class="no-results">💀 tools mining tidak ditemukan. cari keyword lain 💀</div>';
        return;
    }
    
    let html = "";
    filtered.forEach(tool => {
        let platformLabel = tool.platform === "termux" ? "📱 Termux" : "🐉 Kali Linux";
        html += `
            <div class="tool-card">
                <div class="tool-name">${escapeHtml(tool.name)}</div>
                <div class="tool-category">${escapeHtml(platformLabel)}</div>
                <div class="tool-desc">${escapeHtml(tool.desc)}</div>
                <div class="tool-example">💻 contoh: ${escapeHtml(tool.example)}</div>
            </div>
        `;
    });
    grid.innerHTML = html;
}

function handleSearch() {
    currentSearchTerm = document.getElementById("searchInput").value;
    renderTools();
}

function handleCategory() {
    currentPlatform = document.getElementById("categorySelect").value;
    renderTools();
}

function setupGuide() {
    const toggleBtn = document.getElementById("guideToggleBtn");
    const closeBtn = document.getElementById("closeGuideBtn");
    const guideContent = document.getElementById("guideContent");
    if (toggleBtn && closeBtn && guideContent) {
        toggleBtn.addEventListener("click", () => {
            guideContent.classList.toggle("hidden");
            toggleBtn.textContent = guideContent.classList.contains("hidden") ? "📘 BUKA PANDUAN MINING LENGKAP 📘" : "📕 TUTUP PANDUAN 📕";
        });
        closeBtn.addEventListener("click", () => {
            guideContent.classList.add("hidden");
            toggleBtn.textContent = "📘 BUKA PANDUAN MINING LENGKAP 📘";
        });
    }
}

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("searchInput").addEventListener("input", handleSearch);
    document.getElementById("categorySelect").addEventListener("change", handleCategory);
    renderTools();
    setupGuide();
});