export interface IOpenableDocument {
    open(): string;
}

export interface IEditableDocument {
    edit(): string;
    save(): string;
}

export class WordDocument implements IOpenableDocument, IEditableDocument {
    open(): string { return "Abriendo documento Word..."; }
    edit(): string { return "Editando texto..."; }
    save(): string { return "Guardando cambios en disco..."; }
}

export class PDFDocument implements IOpenableDocument {
    open(): string { return "Abriendo PDF protegido..."; }
}

export class DocumentProcessor {
    openDocument(doc: IOpenableDocument): string {
        return doc.open();
    }

    modifyDocument(doc: IEditableDocument): string {
        const e = doc.edit();
        const s = doc.save();
        return `${e} y ${s}`;
    }
}