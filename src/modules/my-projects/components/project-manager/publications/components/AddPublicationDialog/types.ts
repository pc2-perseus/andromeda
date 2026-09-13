import type {
    AddPublicationErrors,
    AddPublicationFormState,
    PublicationSource,
} from "../../types.ts";

export type SubmissionPayload = {
    ptype: "doi" | "bibtex";
    content: string;
    abstract?: string;
};

export type AddPublicationDialogProps = {
    open: boolean;
    loading: boolean;
    defaultOrganization: string;
    onClose: () => void;
    onSubmit: (payload: SubmissionPayload) => Promise<void>;
};

export type StateSetter = React.Dispatch<
    React.SetStateAction<AddPublicationFormState>
>;

export type SourceSectionProps = {
    source: PublicationSource;
    onChange: (source: PublicationSource) => void;
};

export type DOISectionProps = {
    doi: string;
    error?: string;
    onChange: (value: string) => void;
};

export type BibtexSectionProps = {
    bibtex: string;
    abstract: string;
    error?: string;
    onBibtexChange: (value: string) => void;
    onAbstractChange: (value: string) => void;
};

export type StructuredPublicationSectionProps = {
    state: AddPublicationFormState;
    errors: AddPublicationErrors;
    onStateChange: StateSetter;
};
