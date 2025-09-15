export const isBase64DataURI =(str) => {
  if (typeof str !== "string") {
    return false;
  }

  const dataUriRegex = /^data:([a-z]+\/[a-z0-9\-\+\.]+)?;base64,[A-Za-z0-9+/]+={0,2}$/i;

  return dataUriRegex.test(str);
}

