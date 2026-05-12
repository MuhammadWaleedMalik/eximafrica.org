import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

const PageHeader = ({ title, subtitle }: PageHeaderProps) => {
  return (
    <section className="bg-gray-100 py-20 border-b border-gray-200">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{title}</h1>
        {subtitle && <p className="text-xl text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
        <div className="mt-8 flex justify-center">
          <div className="w-20 h-1 bg-red-700" />
        </div>
      </div>
    </section>
  );
};

export default PageHeader;
