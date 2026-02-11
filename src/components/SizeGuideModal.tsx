import { X } from "lucide-react";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: string;
}

const sizeCharts: Record<string, { headers: string[]; rows: string[][] }> = {
  women: {
    headers: ["Size", "Bust (in)", "Waist (in)", "Hip (in)", "Length (in)"],
    rows: [
      ["S", "32-34", "26-28", "35-37", "38-40"],
      ["M", "34-36", "28-30", "37-39", "40-42"],
      ["L", "36-38", "30-32", "39-41", "42-44"],
      ["XL", "38-40", "32-34", "41-43", "44-46"],
      ["XXL", "40-42", "34-36", "43-45", "46-48"],
    ],
  },
  men: {
    headers: ["Size", "Chest (in)", "Waist (in)", "Shoulder (in)", "Length (in)"],
    rows: [
      ["S", "36-38", "30-32", "16-17", "28-29"],
      ["M", "38-40", "32-34", "17-18", "29-30"],
      ["L", "40-42", "34-36", "18-19", "30-31"],
      ["XL", "42-44", "36-38", "19-20", "31-32"],
      ["XXL", "44-46", "38-40", "20-21", "32-33"],
    ],
  },
  accessories: {
    headers: ["Item", "Dimensions"],
    rows: [
      ["Necklace", "16-20 inches"],
      ["Earrings", "2-3 inches"],
      ["Bangles", "2.4-2.8 inches diameter"],
      ["Maang Tikka", "Adjustable"],
      ["Dupatta", "2.5m x 1m"],
    ],
  },
};

const tips = [
  "Take measurements over undergarments for accuracy",
  "Keep the measuring tape snug but not tight",
  "For sarees, free size fits most — blouse may need custom stitching",
  "When between sizes, we recommend going one size up",
];

const SizeGuideModal = ({ isOpen, onClose, category }: SizeGuideModalProps) => {
  if (!isOpen) return null;

  const chart = sizeCharts[category] || sizeCharts.women;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/50" onClick={onClose} />
      <div className="relative bg-background rounded-lg shadow-elevated max-w-lg w-full max-h-[85vh] overflow-y-auto animate-fade-in">
        <div className="sticky top-0 bg-background flex items-center justify-between p-6 border-b border-border">
          <h2 className="font-display text-xl font-bold text-foreground">Size Guide</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {/* Table */}
          <div className="overflow-x-auto mb-8">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {chart.headers.map((h) => (
                    <th key={h} className="font-body font-bold text-xs uppercase tracking-wider text-accent bg-muted/50 px-4 py-3 text-left border-b border-border">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {chart.rows.map((row, i) => (
                  <tr key={i} className="hover:bg-muted/30 transition-colors">
                    {row.map((cell, j) => (
                      <td key={j} className={`px-4 py-3 font-body text-sm border-b border-border ${j === 0 ? "font-bold text-foreground" : "text-muted-foreground"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* How to Measure */}
          <div>
            <h3 className="font-display text-lg font-bold text-foreground mb-3">How to Measure</h3>
            <ul className="space-y-2">
              {tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 mt-0.5 font-body text-xs font-bold">
                    {i + 1}
                  </span>
                  <span className="font-body text-sm text-muted-foreground">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SizeGuideModal;
