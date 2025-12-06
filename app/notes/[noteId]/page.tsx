import NoteDetail from "@/components/NoteDetail"
import Link from "next/link"


export default async function NotePage({params} : {params: Promise<{noteId: string}>}) {
    const {noteId} = await params
    return (
        
        <div>
            <div>
                <div>
                    <Link href={"/s"}>Go back home</Link>
                </div>

                <NoteDetail noteId={Number(noteId)} />
            </div>
        </div>
    )
}


