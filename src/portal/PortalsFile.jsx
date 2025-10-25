
// const PortalsFile = () => {
//   return (
//     <div>PortalsFile</div>
//   )
// }
// export default PortalsFile

import { createPortal } from "react-dom";

function PortalsFile({children, wrapperId}) {
return createPortal(children, document.getElementById(wrapperId));
}
export default PortalsFile;

