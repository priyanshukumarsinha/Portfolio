// Lets the page start a language's main() with a list of options, one on each line
#include <cstdio>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>
#include <emscripten.h>

int languageMain(int argc, char* argv[]);

extern "C" EMSCRIPTEN_KEEPALIVE int start(const char* options){
    std::vector<std::string> words = {"language"};
    std::istringstream text(options);
    std::string line;
    while(std::getline(text, line)) words.push_back(line);

    std::vector<char*> argv;
    for(auto& word : words) argv.push_back(word.data());
    argv.push_back(nullptr);

    int code = languageMain((int)words.size(), argv.data());
    std::cout.flush();
    std::fflush(nullptr);
    return code;
}
