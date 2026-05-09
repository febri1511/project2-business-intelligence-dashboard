export function exportToCSV(data, filename = 'dashboard-export') {
  if (!data || data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        if (typeof value === 'string' && value.includes(',')) {
          return `"${value}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  downloadBlob(blob, `${filename}.csv`);
}

export function exportToExcel(data, filename = 'dashboard-export') {
  if (!data || data.length === 0) return;
  
  // Simple Excel XML format (works without xlsx library)
  const headers = Object.keys(data[0]);
  
  let xmlContent = '<?xml version="1.0"?>\n';
  xmlContent += '<?mso-application progid="Excel.Sheet"?>\n';
  xmlContent += '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"\n';
  xmlContent += '  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">\n';
  xmlContent += '  <Worksheet ss:Name="Data">\n';
  xmlContent += '    <Table>\n';
  
  // Header row
  xmlContent += '      <Row>\n';
  headers.forEach(h => {
    xmlContent += `        <Cell><Data ss:Type="String">${h}</Data></Cell>\n`;
  });
  xmlContent += '      </Row>\n';
  
  // Data rows
  data.forEach(row => {
    xmlContent += '      <Row>\n';
    headers.forEach(h => {
      const value = row[h];
      const type = typeof value === 'number' ? 'Number' : 'String';
      xmlContent += `        <Cell><Data ss:Type="${type}">${value}</Data></Cell>\n`;
    });
    xmlContent += '      </Row>\n';
  });
  
  xmlContent += '    </Table>\n';
  xmlContent += '  </Worksheet>\n';
  xmlContent += '</Workbook>';
  
  const blob = new Blob([xmlContent], { type: 'application/vnd.ms-excel' });
  downloadBlob(blob, `${filename}.xls`);
}

export function exportDashboardSummary(kpis, filename = 'dashboard-summary') {
  const summary = [
    { metric: 'Total Revenue', value: kpis.totalRevenue },
    { metric: 'Total Profit', value: kpis.totalProfit },
    { metric: 'Total Orders', value: kpis.totalOrders },
    { metric: 'Total Customers', value: kpis.totalCustomers },
    { metric: 'Average Order Value', value: Math.round(kpis.avgOrderValue) },
    { metric: 'Profit Margin (%)', value: kpis.profitMargin.toFixed(2) },
    { metric: 'Revenue Growth (%)', value: kpis.revenueGrowth.toFixed(2) },
    { metric: 'Monthly Growth (%)', value: kpis.monthlyGrowth.toFixed(2) }
  ];
  
  exportToCSV(summary, filename);
}

function downloadBlob(blob, filename) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}
