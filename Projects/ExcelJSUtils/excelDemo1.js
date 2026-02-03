const ExcelJs = require('exceljs');

async function excelTest() {
  const workbook = new ExcelJs.Workbook();

  await workbook.xlsx.readFile("C:/Users/Supragya Arya/Downloads/ExcelData1.xlsx"
  );

  const worksheet = workbook.getWorksheet('Sheet1');

  worksheet.eachRow((row, rowNumber) => {
    // your logic here
  });

  const cell = worksheet.getCell(3, 2);
  cell.value = "Iphone";

  await workbook.xlsx.writeFile(
    "C:/Users/Supragya Arya/Downloads/ExcelData1.xlsx"
  );
}

excelTest();
