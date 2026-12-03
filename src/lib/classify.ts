export const classify = (evidence:string) => {
  if (/research reading|preprint|peer.reviewed|hardware experiment/i.test(evidence)) return 'Research';
  if (/engineering reading|engineering write.up/i.test(evidence)) return 'Engineering';
  return 'News';
};
