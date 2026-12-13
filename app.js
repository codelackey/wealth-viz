//import { datasets } from "./data.js";
(() => {
    let currentScope = "us";
    const W = 320;
    const H = 280;
    const netWorthInput = document.getElementById("netWorthInput");

    function formatDollar(amount) {
        if (amount >= 1_000_000) return `$${Number((amount / 1_000_000).toFixed(2))}M`;
        if (amount >= 1_000) return `$${Number((amount / 1_000).toFixed(1))}K`;
        return `$${amount}`;
    }

    function getBandPoints(pStart, pEnd) {
        const h1 = Math.sqrt(pStart) * H;
        const h2 = Math.sqrt(pEnd) * H;
        const halfW1 = (Math.sqrt(pStart) * W) / 2;
        const halfW2 = (Math.sqrt(pEnd) * W) / 2;
        const cx = W / 2;

        return [
            `${cx - halfW1},${h1}`,
            `${cx + halfW1},${h1}`,
            `${cx + halfW2},${h2}`,
            `${cx - halfW2},${h2}`
        ].join(" ");
    }

    function estimateUserPosition(netWorth, data) {
        const tiers = data.tiers;
        const topTier = tiers[0];

        if (netWorth >= topTier.cutoff) {
            const ratio = Math.min(1, Math.log(netWorth / topTier.cutoff) / Math.log(10));
            return {
                popShare: topTier.cumPop * (1 - 0.8 * ratio),
                wealthShare: topTier.cumWealth * (1 - 0.8 * ratio)
            };
        }
        if (netWorth <= 0) {
            return { popShare: 0.95, wealthShare: 0.999 };
        }

        for (let i = 0; i < tiers.length - 1; i++) {
            const high = tiers[i];
            const low = tiers[i + 1];
            const lowCutoff = Math.max(low.cutoff, data.logFloor);

            if (netWorth <= high.cutoff && netWorth >= lowCutoff) {
                const t = (Math.log(netWorth) - Math.log(lowCutoff)) / (Math.log(high.cutoff) - Math.log(lowCutoff));
                return {
                    popShare: low.cumPop + t * (high.cumPop - low.cumPop),
                    wealthShare: low.cumWealth + t * (high.cumWealth - low.cumWealth)
                };
            }
        }

        return { popShare: 0.95, wealthShare: 0.999 };
    }

    function drawPyramid(svgId, key, userShare, tiers, unitLabel) {
        const svg = document.getElementById(svgId);
        svg.innerHTML = "";
        //const SVG_NS = "http://w3.org/2000/svg";
        const SVG_NS = svg.namespaceURI

        let prevCum = 0;
        tiers.forEach((t) => {
            const currCum = t[key];
            const poly = document.createElementNS(SVG_NS, "polygon");
            poly.setAttribute("points", getBandPoints(prevCum, currCum));
            poly.setAttribute("fill", t.color);
            //poly.setAttribute("stroke", "#ffffff");
            poly.setAttribute("stroke", "none");
            //poly.setAttribute("stroke-width", "0.4");

            const title = document.createElementNS(SVG_NS, "title");
            const bandPct = ((currCum - prevCum) * 100).toFixed(1);
            title.textContent = `${t.name}: ${bandPct}% of total (${(currCum * 100).toFixed(1)}% cumulative from top)`;
            poly.appendChild(title);

            svg.appendChild(poly);
            prevCum = currCum;
        });

        const y = Math.sqrt(userShare) * H;
        const halfW = (Math.sqrt(userShare) * W) / 2;
        const cx = W / 2;

        const line = document.createElementNS(SVG_NS, "line");
        line.setAttribute("x1", cx - halfW - 14);
        line.setAttribute("x2", cx + halfW + 14);
        line.setAttribute("y1", y);
        line.setAttribute("y2", y);
        line.setAttribute("stroke", "#1d4ed8");
        line.setAttribute("stroke-width", "2.5");
        line.setAttribute("stroke-dasharray", "4 3");
        svg.appendChild(line);

        const topPct = (userShare * 100).toFixed(1);
        const heightPct = (Math.sqrt(userShare) * 100).toFixed(1);
        const labelX = cx + halfW + 18;
        const labelY = Math.min(Math.max(y - 2, 12), H - 14);

        const label = document.createElementNS(SVG_NS, "text");
        label.setAttribute("x", labelX);
        label.setAttribute("y", labelY);
        label.setAttribute("fill", "#1d4ed8");
        label.setAttribute("font-size", "11");
        label.setAttribute("font-weight", "bold");

        const isWealth = key === "cumWealth";

        const line1 = document.createElementNS(SVG_NS, "tspan");
        line1.setAttribute("x", labelX);
        line1.textContent = isWealth ? `${topPct}% of wealth` : `You: Top ${topPct}%`;

        const line2 = document.createElementNS(SVG_NS, "tspan");
        line2.setAttribute("x", labelX);
        line2.setAttribute("dy", "13");
        line2.setAttribute("font-weight", "normal");
        line2.textContent = isWealth ? "held above you" : `of ${unitLabel}`;
        
        label.appendChild(line1);
        label.appendChild(line2);
        svg.appendChild(label);
    }

    function renderLegend(tiers) {
        const legend = document.getElementById("legend");
        legend.innerHTML = tiers.map((t, idx) => {
            const prevPop = idx === 0 ? 0 : tiers[idx - 1].cumPop;
            const slicePct = ((t.cumPop - prevPop) * 100).toFixed(1);
            const title = idx === 0 || idx === tiers.length - 1 ? t.name : `Next ${slicePct}%`;
            const range = idx === 0
                ? `${formatDollar(t.cutoff)}+`
                : idx === tiers.length - 1
                    ? `<${formatDollar(tiers[idx - 1].cutoff)}`
                    : `${formatDollar(t.cutoff)}–${formatDollar(tiers[idx - 1].cutoff)}`;

            return `
      <div class="legend-item">
        <span class="swatch" style="background:${t.color}"></span>
        <span>${title} (${range})</span>
      </div>
    `;
        }).join("");
    }

    function parseNetWorth(rawValue) {
        const digitsOnly = String(rawValue).replace(/[^\d]/g, "");
        return digitsOnly ? Number(digitsOnly) : 0;
    }

    function handleInput(e) {
        const input = e.target;
        const cursorPos = input.selectionStart;
        const digitsBeforeCursor = input.value.slice(0, cursorPos).replace(/[^\d]/g, "").length;

        const numericVal = parseNetWorth(input.value);
        const formatted = input.value.trim() === "" ? "" : numericVal.toLocaleString("en-US");
        input.value = formatted;

        let newCursor = 0;
        let countedDigits = 0;
        while (newCursor < formatted.length && countedDigits < digitsBeforeCursor) {
            if (/\d/.test(formatted[newCursor])) countedDigits++;
            newCursor++;
        }
        input.setSelectionRange(newCursor, newCursor);
        update(numericVal);
    }

    function setScope(scope) {
        currentScope = scope;
        const data = datasets[scope];

        document.querySelectorAll(".scope-btn").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.scope === scope);
        });

        document.getElementById("mainTitle").textContent = data.mainTitle;
        document.getElementById("popTitle").textContent = data.popTitle;
        document.getElementById("popCaption").textContent = data.popCaption;
        document.getElementById("wealthTitle").textContent = data.wealthTitle;
        document.getElementById("wealthCaption").textContent = data.wealthCaption;
        const linksHtml = data.sources
            .map((s) => `<a href="${s.domain}${s.path}" target="_blank" rel="noopener noreferrer">${s.label}</a>`)
            .join(" &bull; ");
        //console.log(linksHtml);
        //document.getElementById("sourceNote").innerHTML = `Sources: ${linksHtml}`;
        /* Add note, if one exists */
        const noteHtml = data.note ? `<div class="scale-note">${data.note}</div>` : "";
        console.log(noteHtml);
        document.getElementById("sourceNote").innerHTML = `${noteHtml}Sources: ${linksHtml}`;

        renderLegend(data.tiers);
        update();
    }

    function update(val = parseNetWorth(netWorthInput.value)) {
        const data = datasets[currentScope];
        const pos = estimateUserPosition(val, data);
        const topPct = Math.max(0.05, pos.popShare * 100).toFixed(1);

        document.getElementById("userStatus").innerHTML =
            `Estimated Position: <strong>Top ${topPct}%</strong> of ${data.unitLabel}`;

        drawPyramid("popPyramid", "cumPop", pos.popShare, data.tiers, data.unitLabel);
        drawPyramid("wealthPyramid", "cumWealth", pos.wealthShare, data.tiers, data.unitLabel);
    }

    document.querySelectorAll(".scope-btn").forEach((btn) => {
        btn.addEventListener("click", () => setScope(btn.dataset.scope));
    });
    netWorthInput.addEventListener("input", handleInput);

    setScope("us");
})();