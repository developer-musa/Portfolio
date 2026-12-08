const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'images');
if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
}

// 1. Copy generated images from brain folder
const brainDir = 'C:\\Users\\Musa khan\\.gemini\\antigravity\\brain\\e565ceb1-98ca-478e-a381-bef12303dc4d';
const mappings = [
    { src: 'inventory_1787973083734.jpg', dest: 'inventory.jpg' },
    { src: 'pharmacy_1787973120265.jpg', dest: 'pharmacy.jpg' },
    { src: 'expense_1787973219027.jpg', dest: 'expense.jpg' }
];

mappings.forEach(m => {
    const srcPath = path.join(brainDir, m.src);
    const destPath = path.join(imagesDir, m.dest);
    if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath);
        console.log(`Copied ${m.dest}`);
    }
});

// Minimal Pure JS JPEG Encoder to generate ecommerce.jpg, restaurant.jpg, portfolio.jpg
function createJpegEncoder() {
    // Standard JPEG tables
    const std_dc_luminance_nrcodes = [0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0];
    const std_dc_luminance_values = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const std_ac_luminance_nrcodes = [0, 0, 2, 1, 3, 3, 2, 4, 3, 5, 5, 4, 4, 0, 0, 1, 0x7d];
    const std_ac_luminance_values = [
        0x01, 0x02, 0x03, 0x00, 0x04, 0x11, 0x05, 0x12, 0x21, 0x31, 0x41, 0x06, 0x13, 0x51, 0x61, 0x07,
        0x22, 0x71, 0x14, 0x32, 0x81, 0x91, 0xa1, 0x08, 0x23, 0x42, 0xb1, 0xc1, 0x15, 0x52, 0xd1, 0xf0,
        0x24, 0x33, 0x62, 0x72, 0x82, 0x09, 0x0a, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x25, 0x26, 0x27, 0x28,
        0x29, 0x2a, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x43, 0x44, 0x45, 0x46, 0x47, 0x48, 0x49,
        0x4a, 0x53, 0x54, 0x55, 0x56, 0x57, 0x58, 0x59, 0x5a, 0x63, 0x64, 0x65, 0x66, 0x67, 0x68, 0x69,
        0x6a, 0x73, 0x74, 0x75, 0x76, 0x77, 0x78, 0x79, 0x7a, 0x83, 0x84, 0x85, 0x86, 0x87, 0x88, 0x89,
        0x8a, 0x92, 0x93, 0x94, 0x95, 0x96, 0x97, 0x98, 0x99, 0x9a, 0xa2, 0xa3, 0xa4, 0xa5, 0xa6, 0xa7,
        0xa8, 0xa9, 0xaa, 0xb2, 0xb3, 0xb4, 0xb5, 0xb6, 0xb7, 0xb8, 0xb9, 0xba, 0xc2, 0xc3, 0xc4, 0xc5,
        0xc6, 0xc7, 0xc8, 0xc9, 0xca, 0xd2, 0xd3, 0xd4, 0xd5, 0xd6, 0xd7, 0xd8, 0xd9, 0xda, 0xe1, 0xe2,
        0xe3, 0xe4, 0xe5, 0xe6, 0xe7, 0xe8, 0xe9, 0xea, 0xf1, 0xf2, 0xf3, 0xf4, 0xf5, 0xf6, 0xf7, 0xf8,
        0xf9, 0xfa
    ];
    const std_dc_chrominance_nrcodes = [0, 0, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0];
    const std_dc_chrominance_values = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const std_ac_chrominance_nrcodes = [0, 0, 2, 1, 2, 4, 4, 3, 4, 7, 5, 4, 4, 0, 1, 2, 0x77];
    const std_ac_chrominance_values = [
        0x00, 0x01, 0x02, 0x03, 0x11, 0x04, 0x05, 0x21, 0x31, 0x06, 0x12, 0x41, 0x51, 0x07, 0x61, 0x71,
        0x13, 0x22, 0x32, 0x81, 0x08, 0x14, 0x42, 0x91, 0xa1, 0xb1, 0xc1, 0x09, 0x23, 0x33, 0x52, 0xf0,
        0x15, 0x62, 0x72, 0xd1, 0x0a, 0x16, 0x24, 0x34, 0xe1, 0x25, 0xf1, 0x17, 0x18, 0x19, 0x1a, 0x26,
        0x27, 0x28, 0x29, 0x2a, 0x35, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x43, 0x44, 0x45, 0x46, 0x47, 0x48,
        0x49, 0x4a, 0x53, 0x54, 0x55, 0x56, 0x57, 0x58, 0x59, 0x5a, 0x63, 0x64, 0x65, 0x66, 0x67, 0x68,
        0x69, 0x6a, 0x73, 0x74, 0x75, 0x76, 0x77, 0x78, 0x79, 0x7a, 0x82, 0x83, 0x84, 0x85, 0x86, 0x87,
        0x88, 0x89, 0x8a, 0x92, 0x93, 0x94, 0x95, 0x96, 0x97, 0x98, 0x99, 0x9a, 0xa2, 0xa3, 0xa4, 0xa5,
        0xa6, 0xa7, 0xa8, 0xa9, 0xaa, 0xb2, 0xb3, 0xb4, 0xb5, 0xb6, 0xb7, 0xb8, 0xb9, 0xba, 0xc2, 0xc3,
        0xc4, 0xc5, 0xc6, 0xc7, 0xc8, 0xc9, 0xca, 0xd2, 0xd3, 0xd4, 0xd5, 0xd6, 0xd7, 0xd8, 0xd9, 0xda,
        0xe2, 0xe3, 0xe4, 0xe5, 0xe6, 0xe7, 0xe8, 0xe9, 0xea, 0xf2, 0xf3, 0xf4, 0xf5, 0xf6, 0xf7, 0xf8,
        0xf9, 0xfa
    ];

    const YTable = new Array(64);
    const UVTable = new Array(64);
    const fdtbl_Y = new Float32Array(64);
    const fdtbl_UV = new Float32Array(64);

    const default_YTable = [
        16, 11, 10, 16, 24, 40, 51, 61,
        12, 12, 14, 19, 26, 58, 60, 55,
        14, 13, 16, 24, 40, 57, 69, 56,
        14, 17, 22, 29, 51, 87, 80, 62,
        18, 22, 37, 56, 68, 109, 103, 77,
        24, 35, 55, 64, 81, 104, 113, 92,
        49, 64, 78, 87, 103, 121, 120, 101,
        72, 92, 95, 98, 112, 100, 103, 99
    ];

    const default_UVTable = [
        17, 18, 24, 47, 99, 99, 99, 99,
        18, 21, 26, 66, 99, 99, 99, 99,
        24, 26, 56, 99, 99, 99, 99, 99,
        47, 66, 99, 99, 99, 99, 99, 99,
        99, 99, 99, 99, 99, 99, 99, 99,
        99, 99, 99, 99, 99, 99, 99, 99,
        99, 99, 99, 99, 99, 99, 99, 99,
        99, 99, 99, 99, 99, 99, 99, 99
    ];

    const ZigZag = [
        0, 1, 5, 6, 14, 15, 27, 28,
        2, 4, 7, 13, 16, 26, 29, 42,
        3, 8, 12, 17, 25, 30, 41, 43,
        9, 11, 18, 24, 31, 40, 44, 53,
        10, 19, 23, 32, 39, 45, 52, 54,
        20, 22, 33, 38, 46, 51, 55, 60,
        21, 34, 37, 47, 50, 56, 59, 61,
        35, 36, 48, 49, 57, 58, 62, 63
    ];

    const aasf = [
        1.0, 1.387039845, 1.306562965, 1.175875602,
        1.0, 0.785694958, 0.541196100, 0.275899379
    ];

    function initQuantTables(quality = 85) {
        let sf = quality < 50 ? Math.floor(5000 / quality) : Math.floor(200 - quality * 2);
        for (let i = 0; i < 64; i++) {
            let y = Math.floor((default_YTable[i] * sf + 50) / 100);
            YTable[ZigZag[i]] = Math.max(1, Math.min(255, y));
            let uv = Math.floor((default_UVTable[i] * sf + 50) / 100);
            UVTable[ZigZag[i]] = Math.max(1, Math.min(255, uv));
        }
        let k = 0;
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                fdtbl_Y[k] = 1.0 / (YTable[ZigZag[k]] * aasf[row] * aasf[col] * 8.0);
                fdtbl_UV[k] = 1.0 / (UVTable[ZigZag[k]] * aasf[row] * aasf[col] * 8.0);
                k++;
            }
        }
    }

    function computeHuffmanTbl(nrcodes, std_table) {
        let code = 0;
        let posTable = 0;
        let HT = new Array(256);
        for (let k = 1; k <= 16; k++) {
            for (let i = 1; i <= nrcodes[k]; i++) {
                HT[std_table[posTable]] = [code, k];
                posTable++;
                code++;
            }
            code *= 2;
        }
        return HT;
    }

    const YDC_HT = computeHuffmanTbl(std_dc_luminance_nrcodes, std_dc_luminance_values);
    const UVDC_HT = computeHuffmanTbl(std_dc_chrominance_nrcodes, std_dc_chrominance_values);
    const YAC_HT = computeHuffmanTbl(std_ac_luminance_nrcodes, std_ac_luminance_values);
    const UVAC_HT = computeHuffmanTbl(std_ac_chrominance_nrcodes, std_ac_chrominance_values);

    initQuantTables(85);

    function encode(imageWidth, imageHeight, getRGB) {
        let byteout = [];
        let bytepos = 0;
        let byteBuffer = 0;
        let bitsInBuffer = 0;

        function writeByte(b) { byteout.push(b & 0xFF); }
        function writeWord(w) { writeByte(w >> 8); writeByte(w); }

        function writeBits(bs) {
            let value = bs[0], posval = bs[1];
            let val = value & ((1 << posval) - 1);
            let bits = bitsInBuffer + posval;
            val <<= (32 - bits);
            byteBuffer |= val;
            while (bits >= 8) {
                let b = (byteBuffer >> 24) & 0xFF;
                writeByte(b);
                if (b === 0xFF) writeByte(0);
                byteBuffer <<= 8;
                bits -= 8;
            }
            bitsInBuffer = bits;
        }

        // SOI
        writeWord(0xFFD8);
        // APP0
        writeWord(0xFFE0); writeWord(16);
        writeByte(0x4A); writeByte(0x46); writeByte(0x49); writeByte(0x46); writeByte(0x00); // JFIF\0
        writeByte(1); writeByte(1); writeByte(0); writeWord(1); writeWord(1); writeByte(0); writeByte(0);

        // DQT
        writeWord(0xFFDB); writeWord(132);
        writeByte(0);
        for (let i = 0; i < 64; i++) writeByte(YTable[i]);
        writeByte(1);
        for (let i = 0; i < 64; i++) writeByte(UVTable[i]);

        // SOF0
        writeWord(0xFFC0); writeWord(17);
        writeByte(8); writeWord(imageHeight); writeWord(imageWidth); writeByte(3);
        writeByte(1); writeByte(0x11); writeByte(0);
        writeByte(2); writeByte(0x11); writeByte(1);
        writeByte(3); writeByte(0x11); writeByte(1);

        // DHT
        function writeDHT(nrcodes, values, index) {
            writeWord(0xFFC4);
            let len = 3 + 16 + values.length;
            writeWord(len);
            writeByte(index);
            for (let i = 1; i <= 16; i++) writeByte(nrcodes[i]);
            for (let i = 0; i < values.length; i++) writeByte(values[i]);
        }
        writeDHT(std_dc_luminance_nrcodes, std_dc_luminance_values, 0x00);
        writeDHT(std_ac_luminance_nrcodes, std_ac_luminance_values, 0x10);
        writeDHT(std_dc_chrominance_nrcodes, std_dc_chrominance_values, 0x01);
        writeDHT(std_ac_chrominance_nrcodes, std_ac_chrominance_values, 0x11);

        // SOS
        writeWord(0xFFDA); writeWord(12);
        writeByte(3);
        writeByte(1); writeByte(0x00);
        writeByte(2); writeByte(0x11);
        writeByte(3); writeByte(0x11);
        writeByte(0); writeByte(63); writeByte(0);

        // Fast DCT & Quantization
        function fDCTQuant(data, fdtbl) {
            let f = new Float32Array(64);
            let i, dpos = 0;
            for (i = 0; i < 8; i++) {
                let d0 = data[dpos], d1 = data[dpos+1], d2 = data[dpos+2], d3 = data[dpos+3];
                let d4 = data[dpos+4], d5 = data[dpos+5], d6 = data[dpos+6], d7 = data[dpos+7];
                let t0 = d0 + d7, t7 = d0 - d7, t1 = d1 + d6, t6 = d1 - d6;
                let t2 = d2 + d5, t5 = d2 - d5, t3 = d3 + d4, t4 = d3 - d4;
                let t10 = t0 + t3, t13 = t0 - t3, t11 = t1 + t2, t12 = t1 - t2;
                f[dpos] = t10 + t11; f[dpos+4] = t10 - t11;
                let z1 = (t12 + t13) * 0.707106781;
                f[dpos+2] = t13 + z1; f[dpos+6] = t13 - z1;
                let t10_ = t4 + t5, t11_ = t5 + t6, t12_ = t6 + t7;
                let z5 = (t10_ - t12_) * 0.382683433;
                let z2 = 0.541196100 * t10_ + z5;
                let z4 = 1.306562965 * t12_ + z5;
                let z3 = t11_ * 0.707106781;
                let z11 = t7 + z3, z13 = t7 - z3;
                f[dpos+5] = z13 + z2; f[dpos+3] = z13 - z2;
                f[dpos+1] = z11 + z4; f[dpos+7] = z11 - z4;
                dpos += 8;
            }
            for (i = 0; i < 8; i++) {
                let d0 = f[i], d1 = f[i+8], d2 = f[i+16], d3 = f[i+24];
                let d4 = f[i+32], d5 = f[i+40], d6 = f[i+48], d7 = f[i+56];
                let t0 = d0 + d7, t7 = d0 - d7, t1 = d1 + d6, t6 = d1 - d6;
                let t2 = d2 + d5, t5 = d2 - d5, t3 = d3 + d4, t4 = d3 - d4;
                let t10 = t0 + t3, t13 = t0 - t3, t11 = t1 + t2, t12 = t1 - t2;
                let z1 = (t12 + t13) * 0.707106781;
                let t10_ = t4 + t5, t11_ = t5 + t6, t12_ = t6 + t7;
                let z5 = (t10_ - t12_) * 0.382683433;
                let z2 = 0.541196100 * t10_ + z5;
                let z4 = 1.306562965 * t12_ + z5;
                let z3 = t11_ * 0.707106781;
                let z11 = t7 + z3, z13 = t7 - z3;
                f[i] = (t10 + t11) * fdtbl[i];
                f[i+32] = (t10 - t11) * fdtbl[i+32];
                f[i+16] = (t13 + z1) * fdtbl[i+16];
                f[i+48] = (t13 - z1) * fdtbl[i+48];
                f[i+40] = (z13 + z2) * fdtbl[i+40];
                f[i+24] = (z13 - z2) * fdtbl[i+24];
                f[i+8] = (z11 + z4) * fdtbl[i+8];
                f[i+56] = (z11 - z4) * fdtbl[i+56];
            }
            let quantData = new Int32Array(64);
            for (i = 0; i < 64; i++) {
                quantData[ZigZag[i]] = Math.round(f[i]);
            }
            return quantData;
        }

        const category = new Array(65535);
        const bitcode = new Array(65535);
        function initCategory() {
            let nrlower = 1, nrupper = 2;
            for (let cat = 1; cat <= 15; cat++) {
                for (let nr = nrlower; nr < nrupper; nr++) {
                    category[32767 + nr] = cat;
                    bitcode[32767 + nr] = [nr, cat];
                }
                for (let nr = -(nrupper - 1); nr <= -nrlower; nr++) {
                    category[32767 + nr] = cat;
                    bitcode[32767 + nr] = [nrupper - 1 + nr, cat];
                }
                nrlower <<= 1;
                nrupper <<= 1;
            }
        }
        initCategory();

        function processDU(CDU, fdtbl, DC, HTDC, HTAC) {
            let DU = fDCTQuant(CDU, fdtbl);
            let diff = DU[0] - DC;
            if (diff === 0) writeBits(HTDC[0]);
            else {
                let cat = category[32767 + diff];
                writeBits(HTDC[cat]);
                writeBits(bitcode[32767 + diff]);
            }
            let end0pos = 63;
            while (end0pos > 0 && DU[end0pos] === 0) end0pos--;
            if (end0pos === 0) {
                writeBits(HTAC[0x00]);
                return DU[0];
            }
            let i = 1;
            while (i <= end0pos) {
                let r = 0;
                while (DU[i] === 0 && i <= end0pos) { r++; i++; }
                while (r >= 16) {
                    writeBits(HTAC[0xF0]);
                    r -= 16;
                }
                let val = DU[i];
                let cat = category[32767 + val];
                writeBits(HTAC[(r << 4) | cat]);
                writeBits(bitcode[32767 + val]);
                i++;
            }
            if (end0pos !== 63) writeBits(HTAC[0x00]);
            return DU[0];
        }

        let DCY = 0, DCU = 0, DCV = 0;
        let YDU = new Float32Array(64);
        let UDU = new Float32Array(64);
        let VDU = new Float32Array(64);

        for (let ypos = 0; ypos < imageHeight; ypos += 8) {
            for (let xpos = 0; xpos < imageWidth; xpos += 8) {
                let k = 0;
                for (let y = 0; y < 8; y++) {
                    for (let x = 0; x < 8; x++) {
                        let px = Math.min(imageWidth - 1, xpos + x);
                        let py = Math.min(imageHeight - 1, ypos + y);
                        let [r, g, b] = getRGB(px, py);
                        YDU[k] = (0.299 * r + 0.587 * g + 0.114 * b) - 128;
                        UDU[k] = (-0.168736 * r - 0.331264 * g + 0.5 * b);
                        VDU[k] = (0.5 * r - 0.418688 * g - 0.081312 * b);
                        k++;
                    }
                }
                DCY = processDU(YDU, fdtbl_Y, DCY, YDC_HT, YAC_HT);
                DCU = processDU(UDU, fdtbl_UV, DCU, UVDC_HT, UVAC_HT);
                DCV = processDU(VDU, fdtbl_UV, DCV, UVDC_HT, UVAC_HT);
            }
        }

        // Flush remaining bits
        if (bitsInBuffer > 0) {
            let b = (byteBuffer >> 24) & 0xFF;
            writeByte(b);
            if (b === 0xFF) writeByte(0);
        }

        // EOI
        writeWord(0xFFD9);
        return Buffer.from(byteout);
    }

    return { encode };
}

const encoder = createJpegEncoder();

// Canvas Mockup Generator (800x480)
function generateMockup(theme, title, tags, items) {
    const W = 800, H = 480;
    
    return encoder.encode(W, H, (x, y) => {
        // Outer dark background with subtle gradient
        let bgR = 15, bgG = 23, bgB = 42;
        if (theme === 'ecommerce') { bgR = 17; bgG = 24; bgB = 39; }
        if (theme === 'restaurant') { bgR = 24; bgG = 18; bgB = 28; }
        if (theme === 'portfolio') { bgR = 11; bgG = 15; bgB = 25; }

        // Window Card Frame (x: 40 to 760, y: 30 to 450)
        const inFrame = (x >= 40 && x <= 760 && y >= 30 && y <= 450);
        if (!inFrame) {
            // Gradient outer background
            let f = (x + y) / (W + H);
            return [Math.floor(bgR + f * 10), Math.floor(bgG + f * 15), Math.floor(bgB + f * 25)];
        }

        // Inside Window Frame
        // Window Titlebar (y: 30 to 75)
        if (y <= 75) {
            // Window control dots
            if (y >= 47 && y <= 57) {
                let d1 = Math.hypot(x - 70, y - 52);
                let d2 = Math.hypot(x - 90, y - 52);
                let d3 = Math.hypot(x - 110, y - 52);
                if (d1 < 5) return [239, 68, 68];   // Red
                if (d2 < 5) return [245, 158, 11];  // Yellow
                if (d3 < 5) return [16, 185, 129];  // Green
            }
            // URL / Search bar inside titlebar (x: 160 to 640, y: 42 to 64)
            if (x >= 160 && x <= 640 && y >= 42 && y <= 64) {
                return [30, 41, 59];
            }
            return [21, 28, 46];
        }

        // Body Content Area (y: 75 to 450)
        // Sidebar (x: 40 to 200)
        if (x <= 200) {
            // Sidebar menu items
            let relY = y - 75;
            let itemIdx = Math.floor(relY / 55);
            let inItem = (x >= 60 && x <= 180 && (relY % 55 >= 12 && relY % 55 <= 42));
            if (inItem) {
                if (itemIdx === 1) return [99, 102, 241]; // Active menu item (Indigo)
                return [30, 41, 59]; // Inactive item
            }
            return [15, 23, 42];
        }

        // Main Dashboard / App Canvas (x: 200 to 760)
        // Header Banner / Hero in app (x: 230 to 730, y: 100 to 180)
        if (x >= 230 && x <= 730 && y >= 100 && y <= 180) {
            let factor = (x - 230) / 500;
            if (theme === 'ecommerce') {
                return [Math.floor(79 + factor * 50), Math.floor(70 + factor * 20), Math.floor(229 - factor * 40)]; // Indigo/Purple
            } else if (theme === 'restaurant') {
                return [Math.floor(225 - factor * 40), Math.floor(29 + factor * 80), Math.floor(72 + factor * 30)]; // Warm Crimson/Amber
            } else {
                return [Math.floor(6 + factor * 80), Math.floor(182 - factor * 40), Math.floor(212 + factor * 30)]; // Cyan/Blue
            }
        }

        // Product / Menu / Portfolio Grid Cards (y: 210 to 420)
        // 3 Cards: Card 1 (x: 230 to 380), Card 2 (x: 405 to 555), Card 3 (x: 580 to 730)
        let inCard1 = (x >= 230 && x <= 380 && y >= 210 && y <= 420);
        let inCard2 = (x >= 405 && x <= 555 && y >= 210 && y <= 420);
        let inCard3 = (x >= 580 && x <= 730 && y >= 210 && y <= 420);

        if (inCard1 || inCard2 || inCard3) {
            let cardTopY = 210;
            // Image box in card (y: 210 to 310)
            if (y <= 310) {
                let cardIdx = inCard1 ? 0 : inCard2 ? 1 : 2;
                if (theme === 'ecommerce') {
                    // E-commerce product visual gradient
                    return [40 + cardIdx * 25, 60 + cardIdx * 30, 95 + cardIdx * 40];
                } else if (theme === 'restaurant') {
                    // Food dish visual gradient
                    return [80 + cardIdx * 35, 40 + cardIdx * 20, 30 + cardIdx * 15];
                } else {
                    // Code editor / preview window
                    return [30 + cardIdx * 20, 45 + cardIdx * 25, 75 + cardIdx * 35];
                }
            }
            // Card Content area (y: 310 to 420)
            // Button inside card (y: 380 to 405)
            if (y >= 380 && y <= 405 && ((x >= 245 && x <= 365) || (x >= 420 && x <= 540) || (x >= 595 && x <= 715))) {
                return [99, 102, 241]; // Action button
            }
            // Text placeholders
            if (y >= 330 && y <= 342 && ((x >= 245 && x <= 340) || (x >= 420 && x <= 515) || (x >= 595 && x <= 690))) {
                return [241, 245, 249]; // Heading
            }
            if (y >= 352 && y <= 360 && ((x >= 245 && x <= 360) || (x >= 420 && x <= 535) || (x >= 595 && x <= 710))) {
                return [100, 116, 139]; // Description
            }
            return [30, 41, 59]; // Card surface
        }

        // Main canvas background
        return [15, 23, 42];
    });
}

// Generate remaining images
console.log('Generating ecommerce.jpg...');
const ecomBuf = generateMockup('ecommerce', 'E-Commerce Store', ['React', 'Cart'], ['Sneakers', 'Watch', 'Headphones']);
fs.writeFileSync(path.join(imagesDir, 'ecommerce.jpg'), ecomBuf);

console.log('Generating restaurant.jpg...');
const restBuf = generateMockup('restaurant', 'Bistro & Cafe', ['Menu', 'Reserve'], ['Steak', 'Pasta', 'Dessert']);
fs.writeFileSync(path.join(imagesDir, 'restaurant.jpg'), restBuf);

console.log('Generating portfolio.jpg...');
const portBuf = generateMockup('portfolio', 'Developer Portfolio', ['HTML', 'CSS', 'JS'], ['Projects', 'Skills', 'About']);
fs.writeFileSync(path.join(imagesDir, 'portfolio.jpg'), portBuf);

// If any of the first 3 were not present in brain folder, generate them as well
if (!fs.existsSync(path.join(imagesDir, 'inventory.jpg'))) {
    console.log('Generating inventory.jpg fallback...');
    fs.writeFileSync(path.join(imagesDir, 'inventory.jpg'), generateMockup('inventory', 'Inventory System', ['Stock', 'Warehouse'], []));
}
if (!fs.existsSync(path.join(imagesDir, 'pharmacy.jpg'))) {
    console.log('Generating pharmacy.jpg fallback...');
    fs.writeFileSync(path.join(imagesDir, 'pharmacy.jpg'), generateMockup('pharmacy', 'Pharmacy System', ['Rx', 'Medicines'], []));
}
if (!fs.existsSync(path.join(imagesDir, 'expense.jpg'))) {
    console.log('Generating expense.jpg fallback...');
    fs.writeFileSync(path.join(imagesDir, 'expense.jpg'), generateMockup('expense', 'Expense Tracker', ['Budget', 'Analytics'], []));
}

console.log('All 6 distinct project images generated successfully in images/ folder.');
