export function isEmailjsConfigured(config: {
  serviceId: string;
  templateId: string;
  publicKey: string;
}) {
  return Boolean(config.serviceId && config.templateId && config.publicKey);
}
