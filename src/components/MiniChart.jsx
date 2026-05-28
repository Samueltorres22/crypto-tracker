import { Sparklines, SparklinesLine } from "react-sparklines";

export default function MiniChart({ data, positive }) {
  return (
    <Sparklines data={data} width={100} height={30}>
      <SparklinesLine color={positive ? "#22c55e" : "#ef4444"} />
    </Sparklines>
  );
}