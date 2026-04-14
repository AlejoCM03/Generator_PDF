export async function convertHtmlPDF(divElement) {
    const module = await import('/node_modules/html2pdf.js/dist/html2pdf.bundle.min.js')
    const html2pdf = module.default || window.html2pdf

    const element = document.getElementById(divElement)


    const options = {
        // Condiciones para mejorar la calidad
        filename: 'ejemplo.pdf',
        image: {type: 'pdf', quality: '0.98'},
        html2canvas: {scale: 2},

        jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'portrait',
            margin: {top: 8, right: 8, bottom: 8, left: 8}
        }

    }

    html2pdf().set(options).from(element).save()
}