import useResizeObserver from "./useResizeObserver";

export default function useContainerSize(ref) {

    return useResizeObserver(ref);

}