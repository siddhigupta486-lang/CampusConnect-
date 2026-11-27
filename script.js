
function showKruskal() {
    const result = document.getElementById("kruskal-result");

    result.style.display = "block";
    result.innerHTML = `
        <h3>Kruskal's Algorithm - Execution</h3>
        <p>Step 1: Sort edges by weight.</p>
        <p>Step 2: Select A-B (Weight 2).</p>
        <p>Step 3: Select B-C (Weight 3).</p>
        <p>Step 4: Skip A-C (Weight 4), because it creates a cycle.</p>
        <p>Step 5: Select C-D (Weight 5).</p>
        <strong>Final MST Weight = 2 + 3 + 5 = 10</strong>
    `;
}

function showDijkstra() {
    const result = document.getElementById("dijkstra-result");

    result.style.display = "block";
    result.innerHTML = `
        <h3>Dijkstra's Algorithm - Example</h3>
        <p>Consider edges: A-B = 4, A-C = 1, C-B = 2, B-D = 1, C-D = 5.</p>
        <p>Source vertex: A</p>
        <p>Shortest distance to C = 1</p>
        <p>Shortest distance to B = 3 (A → C → B)</p>
        <p>Shortest distance to D = 4 (A → C → B → D)</p>
    `;
}
