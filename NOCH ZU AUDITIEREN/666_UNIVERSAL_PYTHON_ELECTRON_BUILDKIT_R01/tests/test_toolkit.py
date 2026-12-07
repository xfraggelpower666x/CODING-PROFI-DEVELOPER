import json, pathlib, sys, unittest, tempfile
ROOT=pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tools'))
from diagnose import diagnose
class ToolkitTests(unittest.TestCase):
    def test_default_config_has_schema(self):
        config=json.loads((ROOT/'project.config.json').read_text())
        self.assertEqual(config['schema'],1)
        self.assertEqual(config['launch_mode'],'python_backend')
    def test_diagnose_readonly(self):
        result=diagnose(ROOT)
        self.assertIn('toolchain',result)
        self.assertIn('git',result['toolchain'])
    def test_boot_assets_and_scaling(self):
        boot=(ROOT/"electron"/"renderer"/"boot.html").read_text(encoding="utf-8")
        self.assertIn("object-fit:contain",boot)
        for dims in [(1920,1080),(1280,720)]:
            data=(ROOT/"electron"/"renderer"/"assets"/f"bootscreen-{dims[0]}x{dims[1]}.webp").read_bytes()
            self.assertTrue(data.startswith(b"RIFF"))
            self.assertEqual(data[8:12],b"WEBP")
    def test_windows_launcher_process_policy(self):
        launcher=(ROOT/'STARTEN.bat').read_text(encoding='utf-8')
        self.assertIn('-ExecutionPolicy Bypass', launcher)
        self.assertIn('-NoProfile', launcher)
        self.assertNotIn('Set-ExecutionPolicy', launcher)
        self.assertNotIn('-Scope LocalMachine', launcher)
        self.assertNotIn('-Scope CurrentUser', launcher)
        self.assertIn('"%~dp0STARTEN.ps1"', launcher)
    def test_path_escape_rejected(self):
        with tempfile.TemporaryDirectory() as td:
            root=pathlib.Path(td)
            cfg=json.loads((ROOT/'project.config.json').read_text())
            cfg['project_directory']='.'
            cfg['python_entry']='../escape.py'
            (root/'project.config.json').write_text(json.dumps(cfg))
            with self.assertRaises(ValueError):diagnose(root)
if __name__=='__main__':unittest.main()
