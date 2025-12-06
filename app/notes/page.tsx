import AllNotes from "@/components/AllNotes";
import Link from "next/link";

export default function NotesPage() {
  return (
    <div>
      <div>
        <div>
            <Link href="/">Back to Home</Link>
        </div>

        <h1>All Notes</h1>

        <AllNotes />
      </div>
    </div>
  );
}
