const simulateServer = async (): Promise<boolean> => {
  return new Promise((res) => {
    setTimeout(() => res(true), 800);
  });
};

export default simulateServer;
