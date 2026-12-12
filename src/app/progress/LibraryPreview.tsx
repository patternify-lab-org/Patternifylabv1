import Link from "next/link";
import styles from "./progress.module.css";

const colors = ["#14998d", "#1989a9", "#7841e6", "#de4882", "#eb8415", "#386bd6"];
const tree = [[50, 9], [25, 31], [75, 31], [12, 53], [38, 53], [62, 53], [88, 53]];
const graph = [[14, 29], [32, 11], [65, 6], [82, 31], [63, 54], [32, 48], [52, 30]];
const treeEdges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
const graphEdges = [[0, 1], [0, 5], [1, 2], [1, 5], [1, 6], [2, 3], [2, 6], [3, 4], [3, 6], [4, 5], [4, 6], [5, 6]];

function Network({ nodes, edges, purple = false }: { nodes: number[][]; edges: number[][]; purple?: boolean }) {
  return (
    <div className={styles.network}>
      {edges.map(([from, to]) => {
        const [x, y] = nodes[from];
        const [endX, endY] = nodes[to];
        return <i key={from + "-" + to} style={{
          left: x, top: y, width: Math.hypot(endX - x, endY - y),
          transform: `rotate(${Math.atan2(endY - y, endX - x)}rad)`,
        }} />;
      })}
      {nodes.map(([x, y], index) => (
        <b key={index} style={{ left: x, top: y, background: colors[purple ? (index < 4 ? 2 : 3) : index % colors.length] }} />
      ))}
    </div>
  );
}

const previews = [
  {
    title: "Linear Structures", id: "linear-structures",
    art: <div className={styles.chain}>{["Head", "Node A", "Node B", "Tail"].map((node, index) => (
      <span key={node} style={{ background: colors[[0, 1, 2, 4][index]] }}>{node}</span>
    ))}</div>,
  },
  {
    title: "Trees & Graphs", id: "trees-and-graphs",
    art: <><Network nodes={tree} edges={treeEdges} /><Network nodes={graph} edges={graphEdges} /></>,
  },
  {
    title: "Search & Sorting", id: "search-and-sorting",
    art: <div className={styles.bars}>{[19, 28, 38, 19, 35, 49, 32, 48].map((height, index) => (
      <span key={index} style={{ height, background: colors[index % 5] }} />
    ))}</div>,
  },
  {
    title: "Recursion & DP", id: "recursion-and-dp",
    art: <><div className={styles.matrix}>{Array.from({ length: 30 }, (_, index) => (
      <span key={index} style={{ background: colors[(index % 6 + Math.floor(index / 6) * 2) % colors.length] }} />
    ))}</div><Network nodes={tree} edges={treeEdges} purple /></>,
  },
];

export function LibraryPreview() {
  return (
    <section className={styles.library} aria-labelledby="library-title">
      <div className={styles.libraryHeading}>
        <div>
          <h2 id="library-title">DSA Visual Library</h2>
          <p>Interactive Visualizations &amp; Algorithm Playgrounds</p>
        </div>
        <Link className={styles.browse} href="/library">Browse All Modules <span aria-hidden="true">→</span></Link>
      </div>
      <div className={styles.libraryGrid}>
        {previews.map(({ title, id, art }) => (
          <Link className={styles.preview} href={"/library#" + id} key={id}>
            <h3>{title}</h3>
            <div className={styles.art} aria-hidden="true">{art}</div>
            <span className={styles.badge}>Planned learning track</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
