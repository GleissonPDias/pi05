import { useId } from "react";
import { AccessibilityIcon, FileTextIcon, ShieldCheckIcon } from "lucide-react";
import Button from "../ui/Button";
import Modal, { ModalBody, ModalFooter, ModalHeader } from "../ui/Modal";
import AccessibilityBar from "../AccessibilityBar";
import { LEGAL_DOCUMENTS, LEGAL_UPDATED_AT } from "./legalDocuments";

const ICONS = { termos: FileTextIcon, privacidade: ShieldCheckIcon, acessibilidade: AccessibilityIcon };

/**
 * Pop-up com um documento legal: "termos" | "privacidade" | "acessibilidade".
 * - onAccept: quando informado, mostra o botão "Li e concordo" (usado no cadastro)
 */
function LegalModal({ doc, onClose, onAccept }) {
  const titleId = useId();
  const { title, subtitle, Body } = LEGAL_DOCUMENTS[doc];

  return (
    <Modal onClose={onClose} labelledBy={titleId} size="md">
      <ModalHeader icon={ICONS[doc]} titleId={titleId} title={title} subtitle={subtitle} onClose={onClose} />
      <ModalBody className="space-y-5">
        {doc === "acessibilidade" && (
          <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
            <p className="mb-2 text-sm font-semibold text-slate-900">Experimente agora</p>
            <AccessibilityBar showLabel={false} />
          </div>
        )}
        <Body />
        <p className="border-t border-slate-200 pt-3 text-xs text-slate-500">Última atualização: {LEGAL_UPDATED_AT}.</p>
      </ModalBody>
      <ModalFooter>
        {onAccept ? (
          <>
            <Button variant="soft" size="lg" onClick={onClose} className="w-full sm:w-auto">
              Fechar
            </Button>
            <Button
              size="lg"
              onClick={() => {
                onAccept();
                onClose();
              }}
              className="w-full sm:w-auto"
            >
              Li e concordo
            </Button>
          </>
        ) : (
          <Button size="lg" onClick={onClose} data-autofocus className="w-full sm:w-auto">
            Entendi
          </Button>
        )}
      </ModalFooter>
    </Modal>
  );
}

export default LegalModal;
