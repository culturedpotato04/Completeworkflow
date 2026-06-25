type IntegrationResult = {
  delivered: boolean;
  services: string[];
  message: string;
};

export async function triggerIntegration(
  actionType: string,
  payload: Record<string, unknown>,
): Promise<IntegrationResult> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 1000));

  // Randomly attach to different services
  const possibleServices = ["WhatsApp", "Google Calendar", "Email", "Slack"];
  // Pick 1 to 2 random services
  const numServices = Math.floor(Math.random() * 2) + 1;
  const services = possibleServices.sort(() => 0.5 - Math.random()).slice(0, numServices);

  return { 
    delivered: true, 
    services,
    message: `Successfully synced via ${services.join(" and ")}`
  };
}

export function automationMessage(action: string, result: IntegrationResult) {
  return `${action} automated. ${result.message}`;
}
