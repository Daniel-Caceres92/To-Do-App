import FancyText from "@/shared/FancyText";

export default function TestPage () {
    return (
        <FancyText newText="This is a Test Page Wow"/>
    );
}
//The Different method of getting line 5//  
FancyText({
    newText: "New Value"
})