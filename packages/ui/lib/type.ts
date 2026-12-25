import { Dispatch, ReactNode, SetStateAction } from "react";

type SetState<T> = Dispatch<SetStateAction<T>>
type hasChildren = {
    children: ReactNode;
};
export type {hasChildren}

export default SetState