export interface RunResult {
  success: boolean;
  output: string;
  rawOutput?: string;
  compilerError?: string;
  statusText: string;
}

export async function runCppCode(code: string, stdin: string): Promise<RunResult> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        compiler: 'gcc-head',
        code,
        stdin: stdin || '',
        options: 'warning,gnu++17',
        'compiler-option-raw': '-O2',
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const compilerError = (data.compiler_error || data.compiler_message || '').trim();
    const programOut = data.program_output ?? '';
    const programErr = data.program_error ?? '';
    const exitCode = data.status ?? '0';

    if (compilerError && !programOut && exitCode !== '0') {
      return {
        success: false,
        output: '',
        compilerError,
        statusText: 'خطای کامپایل',
      };
    }

    const combinedOut = [programOut, programErr].filter(Boolean).join('\n');
    return {
      success: exitCode === '0',
      output: combinedOut || '(برنامه بدون خطا اجرا شد و خروجی متنی نداشت)',
      rawOutput: combinedOut,
      compilerError: compilerError || undefined,
      statusText: exitCode === '0' ? 'اجرای موفق (Exit 0)' : `پایان با کد ${exitCode}`,
    };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      success: false,
      output: '',
      compilerError: isAbort
        ? 'زمان انتظار برای سرور کامپایلر به پایان رسید (Timeout). لطفاً دوباره تلاش کنید.'
        : 'اتصال به سرور کامپایلر آنلاین (Wandbox) برقرار نشد. اینترنت خود را بررسی کنید یا کد را کپی و در کامپایلر سیستم اجرا کنید.',
      statusText: 'خطا در ارتباط',
    };
  } finally {
    window.clearTimeout(timeout);
  }
}
