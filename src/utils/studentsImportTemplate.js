const HEADERS = ['adm_no', 'full_name', 'dob', 'phone']

const SAMPLE_ROWS = [
  ['ADM-1001', 'Rahul Sharma', '15/08/2010', '+91 9876543210'],
  ['ADM-1002', 'Priya Mehta', '03/01/2011', '9876543211'],
]

export const downloadStudentsImportTemplate = async () => {
  const XLSX = await import('xlsx')
  const sheet = XLSX.utils.aoa_to_sheet([HEADERS, ...SAMPLE_ROWS])
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, sheet, 'Students')

  XLSX.writeFile(workbook, 'students_bulk_import_template.xlsx')
}
