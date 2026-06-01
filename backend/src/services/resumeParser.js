 const fs = require("fs");
const PDFParser = require("pdf2json");

const extractTextFromPDF = (filePath) => {
  return new Promise((resolve, reject) => {
    const pdfParser = new PDFParser();

    pdfParser.on("pdfParser_dataError", (err) => {
      reject(err);
    });

    pdfParser.on("pdfParser_dataReady", (pdfData) => {
      try {
        let text = "";

        pdfData.Pages.forEach((page) => {
          page.Texts.forEach((item) => {
            item.R.forEach((r) => {
              text += decodeURIComponent(r.T) + " ";
            });
          });
        });

        resolve(text);
      } catch (error) {
        reject(error);
      }
    });

    pdfParser.loadPDF(filePath);
  });
};

module.exports = {
  extractTextFromPDF,
};