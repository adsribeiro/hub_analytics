import requests
import json

def test_geojson_url(url: str):
    print(f"Testando URL: {url}")
    try:
        response = requests.get(url, timeout=10)
        if response.status_code == 200:
            print("✅ Sucesso: O arquivo foi encontrado!")
            data = response.json()
            if "features" in data:
                print(f"📦 Contém {len(data['features'])} estados/regiões.")
                # Tbicudo usa a sigla no campo 'id' ou 'properties.sigla'
                first_feature = data['features'][0]
                print(f"🔍 Properties do primeiro item: {json.dumps(first_feature['properties'], indent=2, ensure_ascii=False)}")
                if "id" in first_feature:
                    print(f"🆔 Campo 'id' encontrado: {first_feature['id']}")
            return True
        else:
            print(f"❌ Erro: Status Code {response.status_code}")
            return False
    except Exception as e:
        print(f"💥 Falha: {str(e)}")
        return False

if __name__ == "__main__":
    # Testando URLs candidatas
    urls = [
        "https://raw.githubusercontent.com/codeforamerica/click_that_hood/master/public/data/brazil-states.json",
        "https://raw.githubusercontent.com/tbicudo/br-atlas/master/topojson/br-states.json",
        "https://raw.githubusercontent.com/fititnt/gis-dataset-brasil/master/uf/geojson/uf.json"
    ]
    
    for url in urls:
        if test_geojson_url(url):
            print("-" * 30)
            break
