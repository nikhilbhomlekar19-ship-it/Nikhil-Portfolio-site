import type { SkillGroup } from '../types'

export const skillGroups: SkillGroup[] = [
  { name: 'Programming and querying', items: ['Python', 'SQL'] },
  {
    name: 'Data analysis',
    items: ['Pandas', 'NumPy', 'Exploratory Data Analysis', 'Data Cleaning and Validation', 'Feature Engineering', 'Statistical Analysis'],
  },
  {
    name: 'Business Intelligence',
    items: ['Power BI', 'DAX', 'Power Query', 'Microsoft Excel', 'KPI Reporting', 'Dashboard Development'],
  },
  {
    name: 'Databases and developer tools',
    items: ['SQL Server', 'SQLite', 'MongoDB', 'Git', 'GitHub', 'Jupyter Notebook', 'VS Code'],
  },
  {
    name: 'Analytics, modeling, and APIs',
    items: ['Scikit-learn', 'Isolation Forest', 'Local Outlier Factor', 'dbt', 'FastAPI', 'REST APIs', 'Streamlit'],
  },
]
