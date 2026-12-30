import { clearHandlers, initEvents } from "../events/index.js"
import { useGetLocale } from "../i18n/index.js"
import { resetStateData, resetStateIndex } from "../state/index.js"

let initialRoutData = []

const setStartHash = () => {
    const hashState = window.location.hash

    if (hashState == "") {
        window.location.hash = "#/"
    }
}

setStartHash()

export const getPathName = () => {
    let pathName = window.location.hash.slice(1, window.location.hash.length)

    const validationPathNAme = useGetLocale() != "" ? true : false
    
    let slicedPathName = null
    let findQuery = -1

    if (validationPathNAme) {
       slicedPathName = pathName.slice(3, window.location.hash.length)
    }

    if (slicedPathName) {
        findQuery = slicedPathName.indexOf("?")
    }else {
        findQuery = pathName.indexOf("?")
    }

    if (findQuery != -1 && slicedPathName) {
        slicedPathName = slicedPathName.slice(0, findQuery)
    }
    else if (findQuery != -1) {
        pathName = pathName.slice(0, findQuery)
    }

    return slicedPathName ? slicedPathName : pathName
}


export const createBrowserRouter = (routData) => {
    initialRoutData = routData
    initEvents()
    rebuildWebPages()
}


export const rebuildWebPages = () => {

    ///// reset state index
    resetStateIndex()

    ///// clearHandlers
    clearHandlers()

    const pathName = getPathName()

    console.log("pathName ==>", pathName)

    const rootElement = document.getElementById("root")
    rootElement.innerHTML = ""

    initialRoutData.forEach((rout) => {
        if (rout.path == pathName) {
            rootElement.innerHTML = rout.element()
        }
    })
}


export const useNavigation = () => {

    const locale = useGetLocale()

    const navigation = (routName) => {
        resetStateData()
        window.location.hash = locale != "" ? `/${locale}${routName}` : `${locale}${routName}`
        rebuildWebPages()
    }

    return navigation
}


export const useSearchParams = () => {
    const getCurrentParams = () => {
        const hash = window.location.hash;
        const [route, queryString = ""] = hash.split("?");

        return {
            route,
            params: new URLSearchParams(queryString)
        };
    };

    const set = (name, value) => {
        const { route, params } = getCurrentParams();

        const getParam = params.get(name);

        if (!getParam) {
            params.set(name, value);
        }
        else if (getParam !== value) {
            params.set(name, value);
        }

        history.replaceState(
            null,
            "",
            `${window.location.pathname}${window.location.search}${route}?${params.toString()}`
        );
    };

    const get = (name) => {
        return getCurrentParams().params.get(name);
    };

    const getAll = (name) => {
        return getCurrentParams().params.getAll(name);
    };

    return { set, get, getAll };
};