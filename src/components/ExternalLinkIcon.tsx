import { FiExternalLink } from "react-icons/fi";

interface ExternalLinkIconProps {
  className?: string;
}

export function ExternalLinkIcon({ className }: ExternalLinkIconProps) {
  return <FiExternalLink className={className} size={14} aria-hidden="true" />;
}
