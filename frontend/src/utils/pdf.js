import html2canvas from 'html2canvas-pro'
import { jsPDF } from 'jspdf'

const MAX_CANVAS_SIDE = 16000

/**
 * Снимает DOM-элемент и сохраняет его в PDF.
 * Размер страницы PDF совпадает с размером содержимого (без фиксированного A4).
 */
export async function exportElementToPdf(element, fileName = 'report.pdf') {
  if (!element) return

  const width = Math.max(element.scrollWidth, element.offsetWidth)
  const height = Math.max(element.scrollHeight, element.offsetHeight)

  const canvas = await html2canvas(element, {
    scale: Math.min(2, MAX_CANVAS_SIDE / Math.max(width, height, 1)),
    useCORS: true,
    allowTaint: false,
    backgroundColor: '#ffffff',
    scrollX: 0,
    scrollY: -window.scrollY,
  })

  const imageData = canvas.toDataURL('image/jpeg')

  const pdf = new jsPDF({
    orientation: canvas.width >= canvas.height ? 'landscape' : 'portrait',
    unit: 'px',
    format: [canvas.width, canvas.height],
    hotfixes: ['px_scaling'],
    compress: true,
  })

  pdf.addImage(imageData, 'JPEG', 0, 0, canvas.width, canvas.height)
  pdf.save(fileName)
}
