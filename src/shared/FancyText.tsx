interface Props {
    newText: string;
}

export default function FancyText (props: Props) {
    return (
        <p style={{color: "pink"}} >{props.newText}</p>
    );
}