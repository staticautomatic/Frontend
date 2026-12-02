import Markdown from "react-markdown";

type Prop = {
    content:string,
}

export function Preview({content} : Prop) {
    return (
        <div className="preview">
            <Markdown>
                {content}
            </Markdown>
        </div>
    )
}