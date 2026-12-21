using System;
using System.Diagnostics;
using System.IO;
using System.Windows.Forms;
[assembly:System.Reflection.AssemblyTitle("光影留声")]
[assembly:System.Reflection.AssemblyVersion("0.60.0.0")]
class Courtyard {
 [STAThread] static void Main(){
   string home=AppDomain.CurrentDomain.BaseDirectory;
   string page=Path.Combine(home,"launcher.html");
   if(!File.Exists(page)||!File.Exists(Path.Combine(home,"index.html"))){
      MessageBox.Show("请先完整解压游戏，保留同目录的 launcher.html、index.html 和 start 文件夹。","光影留声");return;
   }
   try{Process.Start(new ProcessStartInfo(page){ UseShellExecute=true });}
   catch(Exception){ MessageBox.Show("请用浏览器打开同目录的 launcher.html。","光影留声"); }
 }
}
